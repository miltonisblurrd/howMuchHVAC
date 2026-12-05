"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Loader2, MapPin, Pencil, Star } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { HoneypotField, TurnstileField, useFormGuard } from "@/components/forms/FormGuard";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { reviews } from "@/lib/reviews";
import {
  FURNACE_BTU,
  TONS,
  cabinetFor,
  climateFor,
  describeSystem,
  recommendSystem,
  type FurnaceBtu,
  type SystemPick,
  type Tons,
} from "@/lib/sizing";
import { money, monthly, priceFor, priceSheet, tiers, type Tier } from "@/lib/price-sheet";
import type { HomeFacts } from "@/app/api/property/route";

type Suggestion = { placeId: string; text: string };
type Equipment = "both" | "furnace" | "ac";

const STEP_COUNT = 5;
const SIZES = [1000, 1250, 1500, 1750, 2000, 2500, 3000, 3500];
const review = reviews[0];

export function BookingWizard({
  embedded = false,
  productName,
  sourcePath = "/booking",
  sourceLabel = "Quote builder",
}: {
  embedded?: boolean;
  productName?: string;
  sourcePath?: string;
  sourceLabel?: string;
} = {}) {
  const router = useRouter();
  const guard = useFormGuard();
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [picked, setPicked] = useState<Suggestion | null>(null);
  const [sessionToken] = useState(() => crypto.randomUUID());

  const [home, setHome] = useState<HomeFacts | null>(null);
  const [squareFeet, setSquareFeet] = useState<number | null>(null);
  const [yearBuilt, setYearBuilt] = useState<number | null>(null);
  const [editingHome, setEditingHome] = useState(false);
  const [equipment, setEquipment] = useState<Equipment>("both");

  const [system, setSystem] = useState<SystemPick | null>(null);
  const [adjusting, setAdjusting] = useState(false);

  const [info, setInfo] = useState({ name: "", phone: "", email: "", notes: "" });
  const [leadId, setLeadId] = useState<string | null>(null);
  const [tier, setTier] = useState<Tier>("better");

  useEffect(() => {
    if (picked && picked.text === query) return;
    setPicked(null);
    const q = query.trim();
    if (q.length < 4) {
      setSuggestions([]);
      return;
    }
    const t = setTimeout(async () => {
      const res = await fetch("/api/address/autocomplete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: q, sessionToken }),
      }).catch(() => null);
      const data = res ? ((await res.json()) as { suggestions?: Suggestion[] }) : null;
      setSuggestions(data?.suggestions ?? []);
    }, 220);
    return () => clearTimeout(t);
  }, [query, picked, sessionToken]);

  const city = home?.city ?? null;

  function sizeSystem(sqft: number, built: number | null, kind: Equipment) {
    const rec = recommendSystem({ squareFeet: sqft, yearBuilt: built, city });
    const pick: SystemPick = {
      tons: kind === "furnace" ? null : rec.tons,
      furnace: kind === "ac" ? null : rec.furnace,
      cabinet: rec.cabinet,
    };
    pick.cabinet = cabinetFor(pick.furnace, pick.tons);
    setSystem(pick);
  }

  async function lookUp() {
    setError("");
    if (!picked && query.trim().length < 6) {
      setError("Start typing your street address.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/property", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ placeId: picked?.placeId, address: picked?.text ?? query, sessionToken }),
      });
      const data = (await res.json()) as { ok: boolean; home?: HomeFacts; error?: string };
      if (!data.ok || !data.home) {
        setError(data.error || "We couldn't read that address. Try the full street address.");
        return;
      }
      setHome(data.home);
      setSquareFeet(data.home.squareFeet);
      setYearBuilt(data.home.yearBuilt);
      setEditingHome(!data.home.found);
      setSuggestions([]);
      setStep(1);
    } catch {
      setError("Something went wrong. Try again, or call Andy.");
    } finally {
      setBusy(false);
    }
  }

  function confirmHome() {
    if (!squareFeet || squareFeet < 300) {
      setError("Pick about how big your home is.");
      return;
    }
    setError("");
    sizeSystem(squareFeet, yearBuilt, equipment);
    setAdjusting(false);
    setStep(2);
  }

  const options = useMemo(
    () =>
      system
        ? tiers.map((t) => ({ ...t, total: priceFor(system, t.id) ?? 0 }))
        : [],
    [system],
  );

  async function submitInfo() {
    if (!home || !system) return;
    setError("");
    const notReady = guard.notReadyMessage();
    if (notReady) {
      setError(notReady);
      return;
    }
    setBusy(true);
    const facts = [
      squareFeet ? `${squareFeet.toLocaleString()} sq ft` : null,
      yearBuilt ? `built ${yearBuilt}` : null,
      home.bedrooms ? `${home.bedrooms} bed` : null,
      home.bathrooms ? `${home.bathrooms} bath` : null,
      home.propertyType,
    ].filter(Boolean);
    const lines = [
      productName ? `Product: ${productName}` : null,
      `Address: ${home.address}`,
      `Home: ${facts.join(" · ") || "not found in records"}${home.found ? "" : " (customer estimate)"}`,
      `Recommended: ${describeSystem(system)} · ${system.cabinet} cabinet`,
      ...options.map((o) => `${o.label}: ${money(o.total)} (${money(monthly(o.total))}/mo)`),
      priceSheet.isSample ? "Prices shown were sample prices." : null,
      info.notes,
    ].filter(Boolean);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: info.name,
          email: info.email,
          phone: info.phone,
          city: [home.city, home.zip].filter(Boolean).join(" ") || null,
          service: productName
            ? `Quote · ${productName} · ${describeSystem(system)}`
            : `Quote · ${describeSystem(system)}`,
          message: lines.join("\n"),
          sourcePath,
          sourceLabel,
          ...guard.payload(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; id?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please call us or try again.");
        return;
      }
      setLeadId(data.id ?? null);
      setStep(4);
    } catch {
      setError("Something went wrong. Please call us or try again.");
    } finally {
      setBusy(false);
    }
  }

  async function bookOption() {
    const option = options.find((o) => o.id === tier);
    setBusy(true);
    if (leadId && option) {
      await fetch("/api/leads/choice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: leadId, choice: `${option.label} · ${money(option.total)}` }),
      }).catch(() => null);
    }
    const first = info.name.trim().split(/\s+/)[0] || "";
    router.push(`/thank-you?name=${encodeURIComponent(first)}`);
  }

  const copy = [
    {
      title: "Let's build your price.",
      body: "Enter your address. We'll look up your home, size a system for it, and show you Good, Better, and Best pricing. It takes about a minute.",
    },
    {
      title: home?.found ? "Here's what we found." : "Tell us about your home.",
      body: home?.found
        ? "From public records for your address. Fix anything that's off."
        : "We couldn't find your home in public records. Tell us roughly how big it is.",
    },
    {
      title: "We sized a system for your home.",
      body: `Based on square footage, age, and how hot it gets${city ? ` in ${city}` : ""}. Andy confirms the size on site before anything is ordered.`,
    },
    {
      title: "Where should we send your options?",
      body: "Your pricing shows up on the next screen. Andy follows up himself. No pressure, no spam.",
    },
    {
      title: "Your options.",
      body: system
        ? `Starting prices for a ${describeSystem(system).toLowerCase()}. Pick one and Andy will confirm it at a free visit.`
        : "",
    },
  ][step];

  return (
    <div
      id={embedded ? "quote" : undefined}
      className={cn("bg-hm-charcoal text-white", embedded ? "scroll-mt-28" : "min-h-screen")}
    >
      <HoneypotField inputRef={guard.honeypotRef} />
      {!embedded && (
        <header className="mx-auto max-w-6xl px-4 pt-4 md:px-6">
          <div className="flex items-center justify-between rounded-2xl bg-black/30 px-4 py-2.5">
            <Logo height={40} />
            <a
              href={site.phones.direct.href}
              className="rounded-full border border-white/40 px-4 py-1.5 text-sm font-semibold hover:bg-white/10"
            >
              Have questions? <span className="hidden sm:inline">{site.phones.direct.display}</span>
            </a>
          </div>
        </header>
      )}

      <main
        className={cn(
          "mx-auto grid gap-10 px-4 pb-16 md:px-6",
          embedded
            ? "max-w-[520px] py-16"
            : "max-w-6xl pt-10 lg:grid-cols-[1fr_minmax(0,460px)] lg:gap-16 lg:pt-16",
        )}
      >
        {embedded && (
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Get a quote</h2>
        )}

        {!embedded && (
          <section className="flex gap-6 lg:gap-10">
            <Timeline step={step} />
            <div className="min-w-0">
              <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl">
                {copy.title}
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">{copy.body}</p>
              {review && <Review quote={review} className="mt-8 hidden max-w-lg lg:block" />}
            </div>
          </section>
        )}

        <Timeline step={step} layout="horizontal" className={embedded ? undefined : "lg:hidden"} />

        <section className="self-start rounded-3xl bg-white p-6 text-hm-charcoal shadow-xl md:p-8">
          {step > 0 && (
            <button
              type="button"
              onClick={() => {
                setError("");
                setStep((s) => (s === 4 ? 4 : s - 1));
              }}
              className={cn(
                "mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-hm-muted hover:text-hm-charcoal",
                step === 4 && "hidden",
              )}
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
          )}

          {step === 0 && (
            <div>
              <ul className="space-y-2.5">
                {["We look up your home", "We size a system for it", "You see your price up front"].map((item) => (
                  <li key={item} className="flex items-center gap-3 font-medium">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-hm-red text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <form
                className="relative mt-6 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  void lookUp();
                }}
              >
                <div className="relative flex-1">
                  <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-hm-muted" />
                  <input
                    autoFocus={!embedded}
                    autoComplete="street-address"
                    role="combobox"
                    aria-expanded={suggestions.length > 0}
                    aria-label="Your address"
                    placeholder="Your address"
                    className="hm-input !pl-10"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  {suggestions.length > 0 && (
                    <ul className="absolute left-0 right-0 top-full z-10 mt-1 overflow-hidden rounded-xl border border-hm-line bg-white shadow-lg">
                      {suggestions.map((s) => (
                        <li key={s.placeId}>
                          <button
                            type="button"
                            className="block w-full px-4 py-3 text-left text-sm hover:bg-hm-fog"
                            onClick={() => {
                              setPicked(s);
                              setQuery(s.text);
                              setSuggestions([]);
                            }}
                          >
                            {s.text}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <button
                  type="submit"
                  aria-label="Look up my home"
                  disabled={busy}
                  className="flex h-12 w-14 shrink-0 items-center justify-center rounded-xl bg-hm-red text-white transition hover:brightness-110 disabled:opacity-60"
                >
                  {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <ArrowRight className="h-5 w-5" />}
                </button>
              </form>
              <p className="mt-3 text-xs text-hm-muted">
                Serving Orange County, Los Angeles, and San Diego. {site.license}
              </p>
            </div>
          )}

          {step === 1 && home && (
            <div>
              <p className="flex items-start gap-2 text-sm font-semibold">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-hm-red" />
                {home.address}
              </p>

              {home.found && !editingHome ? (
                <>
                  <dl className="mt-5 grid grid-cols-2 gap-3">
                    <Fact label="Size" value={squareFeet ? `${squareFeet.toLocaleString()} sq ft` : "—"} />
                    <Fact label="Built" value={yearBuilt ? String(yearBuilt) : "—"} />
                    <Fact label="Bedrooms" value={home.bedrooms ? String(home.bedrooms) : "—"} />
                    <Fact label="Bathrooms" value={home.bathrooms ? String(home.bathrooms) : "—"} />
                  </dl>
                  <button
                    type="button"
                    onClick={() => setEditingHome(true)}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm text-hm-muted underline"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Something&apos;s off
                  </button>
                </>
              ) : (
                <div className="mt-5">
                  <p className="font-semibold">About how big is your home?</p>
                  <div className="mt-3 grid grid-cols-4 gap-2">
                    {SIZES.map((size) => (
                      <Chip key={size} active={squareFeet === size} onClick={() => setSquareFeet(size)}>
                        {size >= 3500 ? "3,500+" : size.toLocaleString()}
                      </Chip>
                    ))}
                  </div>
                  <label className="mt-3 block">
                    <span className="mb-1.5 block text-sm text-hm-muted">Or enter square feet</span>
                    <input
                      inputMode="numeric"
                      className="hm-input"
                      value={squareFeet ?? ""}
                      onChange={(e) => setSquareFeet(Number(e.target.value.replace(/\D/g, "")) || null)}
                    />
                  </label>
                </div>
              )}

              <p className="mt-6 font-semibold">What heats and cools it now?</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {(
                  [
                    ["both", "AC + furnace"],
                    ["furnace", "Furnace only"],
                    ["ac", "AC only"],
                  ] as const
                ).map(([id, label]) => (
                  <Chip key={id} active={equipment === id} onClick={() => setEquipment(id)}>
                    {label}
                  </Chip>
                ))}
              </div>

              <PrimaryButton onClick={confirmHome}>
                {home.found && !editingHome ? "Yes, that's my home" : "Continue"}
              </PrimaryButton>
            </div>
          )}

          {step === 2 && system && (
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-hm-muted">
                Recommended for your home
              </p>
              <p className="mt-2 font-display text-3xl font-bold leading-tight">{describeSystem(system)}</p>
              <p className="mt-2 text-sm text-hm-muted">
                {[
                  squareFeet ? `${squareFeet.toLocaleString()} sq ft` : null,
                  yearBuilt ? `built ${yearBuilt}` : null,
                  `${climateFor(city)} climate`,
                  `${system.cabinet} cabinet`,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>

              {adjusting ? (
                <div className="mt-6 space-y-5">
                  {equipment !== "furnace" && (
                    <div>
                      <p className="text-sm font-semibold">Cooling size</p>
                      <div className="mt-2 grid grid-cols-4 gap-2">
                        {TONS.map((t) => (
                          <Chip
                            key={t}
                            active={system.tons === t}
                            onClick={() =>
                              setSystem((s) => s && { ...s, tons: t as Tons, cabinet: cabinetFor(s.furnace, t) })
                            }
                          >
                            {t} ton
                          </Chip>
                        ))}
                      </div>
                    </div>
                  )}
                  {equipment !== "ac" && (
                    <div>
                      <p className="text-sm font-semibold">Furnace size</p>
                      <div className="mt-2 grid grid-cols-5 gap-2">
                        {FURNACE_BTU.map((b) => (
                          <Chip
                            key={b}
                            active={system.furnace === b}
                            onClick={() =>
                              setSystem((s) => s && { ...s, furnace: b as FurnaceBtu, cabinet: cabinetFor(b, s.tons) })
                            }
                          >
                            {b}K
                          </Chip>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setAdjusting(true)}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm text-hm-muted underline"
                >
                  <Pencil className="h-3.5 w-3.5" /> I know my size
                </button>
              )}

              <PrimaryButton onClick={() => setStep(3)}>Looks right</PrimaryButton>
            </div>
          )}

          {step === 3 && (
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                void submitInfo();
              }}
            >
              <Field label="Full name" autoComplete="name" value={info.name} onChange={(name) => setInfo((s) => ({ ...s, name }))} />
              <Field label="Phone" type="tel" autoComplete="tel" value={info.phone} onChange={(phone) => setInfo((s) => ({ ...s, phone }))} />
              <Field label="Email" type="email" autoComplete="email" value={info.email} onChange={(email) => setInfo((s) => ({ ...s, email }))} />
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-hm-muted">Anything else? (optional)</span>
                <textarea
                  rows={2}
                  className="hm-input !h-auto py-3"
                  placeholder="Age of the system, rooms that never cool down…"
                  value={info.notes}
                  onChange={(e) => setInfo((s) => ({ ...s, notes: e.target.value }))}
                />
              </label>
              <TurnstileField onToken={guard.setTurnstileToken} />
              <PrimaryButton type="submit" disabled={busy || !info.name || !info.phone || !info.email}>
                {busy ? "Saving…" : "See my pricing"}
              </PrimaryButton>
            </form>
          )}

          {step === 4 && (
            <div>
              {priceSheet.isSample && (
                <p className="mb-4 rounded-lg bg-hm-fog px-3 py-2 text-xs text-hm-muted">
                  Sample pricing. Andy confirms your final price at the visit.
                </p>
              )}
              <div className="space-y-3">
                {options.map((o) => {
                  const active = tier === o.id;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setTier(o.id)}
                      className={cn(
                        "w-full rounded-2xl border p-4 text-left transition",
                        active ? "border-hm-red ring-2 ring-hm-red/25" : "border-hm-line hover:border-hm-muted/40",
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-display text-xl font-bold">{o.label}</span>
                            {o.popular && (
                              <span className="rounded-full bg-hm-red px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                                Most popular
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-sm text-hm-muted">{o.blurb}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-display text-2xl font-bold">
                            {money(monthly(o.total))}
                            <span className="text-sm font-semibold text-hm-muted">/mo</span>
                          </p>
                          <p className="text-xs text-hm-muted">{money(o.total)} total</p>
                        </div>
                      </div>
                      {active && (
                        <ul className="mt-3 space-y-1 border-t border-hm-line pt-3 text-sm">
                          {[...o.features, o.warranty].map((f) => (
                            <li key={f} className="flex items-center gap-2">
                              <Check className="h-3.5 w-3.5 text-hm-red" strokeWidth={3} /> {f}
                            </li>
                          ))}
                        </ul>
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-hm-muted">
                Monthly is an example over {priceSheet.financeMonths} months, subject to credit approval.
              </p>
              <PrimaryButton onClick={bookOption} disabled={busy}>
                {busy ? "Sending…" : "Book a free visit for this option"}
              </PrimaryButton>
            </div>
          )}

          {error && <p className="mt-4 text-sm text-hm-red">{error}</p>}
        </section>

        {review && <Review quote={review} className={embedded ? undefined : "lg:hidden"} />}
      </main>
    </div>
  );
}

function Timeline({
  step,
  layout = "vertical",
  className,
}: {
  step: number;
  layout?: "vertical" | "horizontal";
  className?: string;
}) {
  const horizontal = layout === "horizontal";
  return (
    <ol
      className={cn(
        horizontal
          ? "flex items-center"
          : "relative mt-3 hidden shrink-0 flex-col items-center lg:flex",
        className,
      )}
      aria-label={`Step ${step + 1} of ${STEP_COUNT}`}
    >
      {Array.from({ length: STEP_COUNT }).map((_, i) => (
        <li
          key={i}
          className={cn("flex items-center", horizontal ? i < STEP_COUNT - 1 && "flex-1" : "flex-col")}
        >
          <span
            className={cn(
              "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition",
              i < step && "border-hm-red bg-hm-red",
              i === step && "border-white bg-white",
              i > step && "border-white/50",
            )}
          >
            {i < step && <Check className="h-2.5 w-2.5 text-white" strokeWidth={4} />}
          </span>
          {i < STEP_COUNT - 1 && (
            <span
              className={cn(
                i < step ? "bg-hm-red" : "bg-white/40",
                horizontal ? "h-0.5 flex-1" : "h-7 w-0.5",
              )}
            />
          )}
        </li>
      ))}
    </ol>
  );
}

function Review({
  quote,
  className,
}: {
  quote: { quote: string; name: string };
  className?: string;
}) {
  return (
    <figure className={cn("border-t border-white/15 pt-6", className)}>
      <div className="flex items-center justify-between">
        <div className="flex gap-0.5 text-hm-red">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <span className="text-sm font-semibold text-white/80">Google Reviews</span>
      </div>
      <blockquote className="mt-3 italic text-white/85">&ldquo;{quote.quote}&rdquo;</blockquote>
      <figcaption className="mt-3 font-semibold">{quote.name}</figcaption>
    </figure>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-hm-fog px-4 py-3">
      <dt className="text-xs font-semibold uppercase tracking-wide text-hm-muted">{label}</dt>
      <dd className="mt-0.5 font-display text-lg font-bold">{value}</dd>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-xl border px-2 py-2.5 text-sm font-semibold transition",
        active ? "border-hm-charcoal bg-hm-charcoal text-white" : "border-hm-line hover:border-hm-muted/40",
      )}
    >
      {children}
    </button>
  );
}

function PrimaryButton({
  children,
  onClick,
  type = "button",
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-hm-red font-display font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </button>
  );
}

function Field({
  label,
  type = "text",
  autoComplete,
  value,
  onChange,
}: {
  label: string;
  type?: string;
  autoComplete?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-hm-muted">{label}</span>
      <input
        type={type}
        required
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="hm-input"
      />
    </label>
  );
}
