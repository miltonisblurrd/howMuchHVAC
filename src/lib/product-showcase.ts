export type ShowcaseCard = { title: string; body: string; image: string };
export type ShowcasePart = { title: string; body: string };

export type ProductShowcase = {
  title: string;
  intro: string;
  cards: ShowcaseCard[];
  partsTitle?: string;
  partsIntro?: string;
  parts?: ShowcasePart[];
};

function shot(slug: string, slot: "left" | "center" | "right") {
  return `/products/scenes/${slug}-${slot}.jpg`;
}

function pack(
  slug: string,
  title: string,
  intro: string,
  cards: { title: string; body: string }[],
): ProductShowcase {
  const slots = ["left", "center", "right"] as const;
  return {
    title,
    intro,
    cards: cards.map((card, index) => ({
      ...card,
      image: shot(slug, slots[index] ?? "center"),
    })),
  };
}

const showcases: Record<string, ProductShowcase> = {
  "essentials-single-zone": pack(
    "essentials-single-zone",
    "One room, with the line set already in the kit",
    "Essentials is the ACiQ single-zone wall system that arrives as a matched pair. The room that never matched the rest of the house gets its own temperature.",
    [
      { title: "The room that was always wrong", body: "A bedroom over the garage, an office, a sunroom. Essentials heats and cools that space. The rest of the house stays on the system it already has." },
      { title: "Five sizes, not a guess", body: "9,000 through 36,000 BTU. If the room is bigger than the largest box, or you need a second head, this is the wrong system and we will say so." },
      { title: "The kit is the starting point", body: "Remote, 16-foot line set, indoor head, outdoor unit. How Much? can mount it. A careful homeowner can too. The BTU still has to be right." },
    ],
  ),
  "single-zone-standard": pack(
    "single-zone-standard",
    "A wall system for one room",
    "Standard is the single-zone ACiQ mini-split for a room that needs its own heat and cool in ordinary weather, without the cold-climate equipment.",
    [
      { title: "Leave the ducts alone", body: "You are adding a zone. The furnace, the thermostat, and the rooms that already work stay put." },
      { title: "Where the head goes", body: "High on a clear wall, blowing across the room. Not at the pillow, and not into a curtain." },
      { title: "The outdoor unit has a place", body: "A pad or a bracket with air around it, and a line path that is actually the length of that wall." },
    ],
  ),
  "single-zone-extreme": pack(
    "single-zone-extreme",
    "Heat at 22 below, cool at 122",
    "Single Zone Extreme is the ACiQ mini-split for a room that still has to be warm when the weather is not mild. The indoor piece can be more than a wall head.",
    [
      { title: "The cold night is the point", body: "Published heating goes down to -22 F. Published cooling goes up to 122 F. That is why this series exists." },
      { title: "The indoor unit can change", body: "Wall, cassette, slim cassette, concealed duct, or floor mount. The room picks the shape. The condenser picks the capacity." },
      { title: "Up to a very large room", body: "The family runs from 9,000 BTU to 60,000. A garage apartment and a studio are not the same condenser." },
    ],
  ),
  "multi-zone-standard": pack(
    "multi-zone-standard",
    "More than one room, still one outdoor unit",
    "Standard multi-zone is how a house gets room-by-room temperatures without a head count that the condenser cannot feed.",
    [
      { title: "The rooms do not agree", body: "One person sleeps cold. One works in a hot office. Each head has its own setpoint, so the hallway thermostat stops refereeing." },
      { title: "The condenser has a limit", body: "Two heads, three, four, or five. The BTU of those heads and the length of the lines have to fit that outdoor unit." },
      { title: "Close the door", body: "That is the point of a zone. The bedroom can be cool with the door shut. Empty rooms stay off." },
    ],
  ),
  "multi-zone-extreme": pack(
    "multi-zone-extreme",
    "Zones that still heat in real cold",
    "Extreme multi-zone is the same layout as Standard, with heating published down to -22 F. Buy it when the cold is the reason, not the logo.",
    [
      { title: "Several rooms, one pad", body: "The outdoor unit is the only thing on the side of the house. The rooms each get a head." },
      { title: "Mix the indoor styles", body: "A cassette in the living room and a wall head in the bedroom can share a condenser when the capacity adds up." },
      { title: "The far room is the test", body: "The longest line is the one we measure first. A head that cannot be reached is not a head we order." },
    ],
  ),
  "ceiling-cassette": pack(
    "ceiling-cassette",
    "Air from the ceiling, walls left clear",
    "The cassette is the indoor unit you see as a grille. Four-way supply, return through the center, and a pump already in the chassis.",
    [
      { title: "No wall space required", body: "Use it when a wall head would land on a window, a cabinet, or the art. The ceiling does the work." },
      { title: "Joists decide", body: "A standard cassette wants room, typically 24-inch centers. Sixteen-inch bays are the slim cassette." },
      { title: "It is still a zone", body: "The grille does not make it central air. A matching condenser outside is the other half." },
    ],
  ),
  "slim-ceiling-cassette": pack(
    "slim-ceiling-cassette",
    "A cassette that fits the joists you have",
    "Slim cassettes are the one-way ceiling units. They exist so a 16-inch joist bay does not have to be rebuilt.",
    [
      { title: "Sixteen inches", body: "That spacing is the reason to choose slim. We measure the bay before the ceiling is opened." },
      { title: "One direction", body: "Air leaves one side and returns on the other. Aim it into the room, not into the wall." },
      { title: "The grille is the finish", body: "The chassis is above the drywall. What you live with is the panel." },
    ],
  ),
  "concealed-duct": pack(
    "concealed-duct",
    "The equipment stays above the ceiling",
    "A concealed duct unit hides the mini-split and feeds short runs to grilles. The room does not get a head on the wall.",
    [
      { title: "Grilles, not a wall unit", body: "Supply and return are the only parts in the room. The air handler is in the cavity." },
      { title: "Short ducts, on purpose", body: "This is not a whole-house attic system. The runs have to be short enough for the static the unit can push." },
      { title: "Up to 60,000 BTU", body: "The size range is wide. The cavity and the condenser still have to agree." },
    ],
  ),
  "floor-mount": pack(
    "floor-mount",
    "Low on the wall, when high will not work",
    "The floor-mount head sits at the bottom of the wall. It is for rooms with no high wall, a sloped ceiling, or a spot under a window.",
    [
      { title: "Clear the discharge", body: "A sofa against the unit is a blocked unit. The air has to leave the cabinet." },
      { title: "From a small room to a large one", body: "9,000 through 60,000 BTU. The condenser is matched to the head you actually need." },
      { title: "It can share the outdoor unit", body: "On a multi-zone system, a floor head and a wall head can sit on the same condenser." },
    ],
  ),
  "standard-heat-pump": pack(
    "standard-heat-pump",
    "Inverter comfort on the ducts you have",
    "The Standard high-efficiency heat pump is a ducted split. The condenser modulates. The air handler connects to the ductwork.",
    [
      { title: "The house already has ducts", body: "This is the system when the ducts are worth keeping. A head in every room is a different category." },
      { title: "It ramps", body: "The compressor is not only on or off. That is the comfort difference against an old single-stage unit." },
      { title: "The pair is matched", body: "The communicating air handler belongs to this condenser. We order them together." },
    ],
  ),
  "extreme-heat-pump": pack(
    "extreme-heat-pump",
    "Ducted heat that is rated for the cold",
    "Extreme is the central heat pump for a house that needs heat when the temperature drops, without giving up the ducts.",
    [
      { title: "Down to -22 F", body: "That published heating number is why this series is on the quote. Mild-weather houses often do not need it." },
      { title: "The furnace can stay", body: "Dual fuel, with a coil and a gas furnace, is a real option. We quote it when the heat load says so." },
      { title: "Ducts still get checked", body: "A cold back bedroom with no airflow is not fixed by a colder-climate condenser." },
    ],
  ),
  "extreme-plus-heat-pump": pack(
    "extreme-plus-heat-pump",
    "The higher cold-climate split",
    "Extreme+ is the step up. Andy puts it next to Extreme so you can see what the money changes.",
    [
      { title: "The step has to earn it", body: "If the house would be just as comfortable on Extreme, that is the system we quote." },
      { title: "Same outdoor range", body: "Heating to -22 F and cooling to 122 F. The difference is the equipment, not a wider weather claim." },
      { title: "Indoor unit included in the decision", body: "Air handler or coil and furnace. The indoor piece is half the system." },
    ],
  ),
  "r32-heat-pump": pack(
    "r32-heat-pump",
    "R-32 heat and cool, through the ducts",
    "This ducted heat pump is specified for R-32. Heating is published to -22 F. The air handler has to be the matching piece.",
    [
      { title: "Do not mix refrigerants", body: "An older coil is not a place to land this condenser. The pair is ordered together." },
      { title: "Two tons through five", body: "Capacity follows the house. The sticker on the old unit is a clue, not the answer." },
      { title: "Register the warranty", body: "Twelve years on the compressor and seven on parts, after the unit is registered." },
    ],
  ),
  "essentials-central-heat-pump": pack(
    "essentials-central-heat-pump",
    "The ducted Essentials pair",
    "Essentials central is the R-32 inverter split for a house that wants modulating equipment and already has ducts.",
    [
      { title: "Not the wall kit", body: "Mini-split Essentials is one room. This is the whole ducted house." },
      { title: "Matched from the start", body: "Condenser and air handler are a pair. Tonnage runs from 1.5 to 5." },
      { title: "Say if you need -22 F", body: "If deep cold is the job, Extreme or the R-32 high-efficiency line is the conversation. We will not blur them." },
    ],
  ),
  "top-discharge-heat-pump": pack(
    "top-discharge-heat-pump",
    "Air leaves through the top",
    "Top discharge is a placement choice. The fan blows up, so the condenser can sit where a side blow would hit a wall.",
    [
      { title: "Look up", body: "A deck, a cover, or a low eave will stall a top-discharge fan. Clearance above the unit is the measurement." },
      { title: "R-454B split", body: "This version is the R-454B top-discharge heat pump, two through five tons." },
      { title: "Open pad, different unit", body: "If the side yard is open, a side-discharge condenser is often the simpler machine. We will say that." },
    ],
  ),
  "top-discharge-heat-pump-r32": pack(
    "top-discharge-heat-pump-r32",
    "The same shape, on R-32",
    "This is the top-discharge split specified for R-32, published around 15.2 SEER2. The indoor unit has to match.",
    [
      { title: "Refrigerant is the split", body: "The other top-discharge system is R-454B. This one is R-32. They are not interchangeable indoor units." },
      { title: "Tight side yards", body: "Buy the top fan because of the wall next to the pad, not because the cabinet looks taller." },
      { title: "Inverter", body: "Output follows the load. The ducts still have to carry it." },
    ],
  ),
  "high-efficiency-air-conditioner": pack(
    "high-efficiency-air-conditioner",
    "A condenser for the furnace you are keeping",
    "This ACiQ outdoor unit cools. The furnace heats. The coil between them has to be the matching refrigerant.",
    [
      { title: "Cooling only", body: "If you want the outdoor unit to heat, that is a heat pump. This page is air conditioning." },
      { title: "R-454B coil", body: "Current condensers in this family are not a match for an old R-410A coil." },
      { title: "Half-ton sizes exist", body: "The family includes 1.5 through 5 tons, with the half steps. The house picks one." },
    ],
  ),
  "central-air-conditioners": pack(
    "central-air-conditioners",
    "The workhorse air conditioner",
    "These are ACiQ's standard central condensers. R4A5S, at 14.3 SEER2 single stage, is the plain version. Higher series are on the same list.",
    [
      { title: "A series, then a tonnage", body: "The quote names the family. The size comes after the ducts and the house are seen." },
      { title: "The coil is part of it", body: "Condenser, coil, and blower are matched. One of the three being new is not a system." },
      { title: "Not the inverter line", body: "Modulating high-efficiency condensers are a different ACiQ family. We will not mix the names." },
    ],
  ),
  "central-heat-pumps": pack(
    "central-heat-pumps",
    "Heat and cool through the ducts",
    "Standard ACiQ heat pumps, including the two-stage communicating H4H7T at 17 SEER2. They are not the cold-climate Extreme line.",
    [
      { title: "One outdoor unit, both seasons", body: "The heat pump heats and cools. Strips or a furnace stay only when the house needs that backup." },
      { title: "Communicating means the control", body: "A communicating condenser wants an indoor control that speaks to it. The stat on the wall may have to change." },
      { title: "Deep cold is a different page", body: "If the job is heat at -22 F, Extreme is the system we open instead." },
    ],
  ),
  "select-80-furnace": pack(
    "select-80-furnace",
    "Single stage, on the metal vent",
    "Select 80 is the straightforward ACiQ gas furnace. Eighty percent, one firing rate, and a flue that is already metal.",
    [
      { title: "The vent decides", body: "This furnace does not go on PVC. If the house can take a condensing vent, the 96% is the other quote." },
      { title: "BTU, not tons", body: "Input and temperature rise size a furnace. The condenser tons do not pick it by themselves." },
      { title: "It still has to cool", body: "The blower moves the air conditioner's air in summer. We match that, not only the heat." },
    ],
  ),
  "select-96-furnace": pack(
    "select-96-furnace",
    "Two stage, and it condenses",
    "Select 96 is the ACiQ furnace that makes water and vents in PVC. Low fire on mild days, high fire when the house needs it.",
    [
      { title: "The drain is part of the furnace", body: "Condensate has to leave the closet. A furnace that drips into the platform is not finished." },
      { title: "Quieter most of the year", body: "Two stage is the comfort in a mild climate. High stage is there for the cold morning." },
      { title: "We will show the 80%", body: "If rebuilding the vent costs more than the fuel you would save, you will see that number." },
    ],
  ),
  "gas-furnaces": pack(
    "gas-furnaces",
    "Variable, communicating, modulating",
    "This page is the rest of the ACiQ gas line, from an 80% communicating furnace up to the 97% modulating model.",
    [
      { title: "One model, not the whole list", body: "G97CMN, G96VTN, N80MSN, and the others are choices. The vent and the closet pick one." },
      { title: "Ninety and above condenses", body: "PVC and a drain. Eighty percent stays on metal vent." },
      { title: "The blower serves the cooling", body: "A variable-speed furnace is also the fan for the coil. We size it that way." },
    ],
  ),
  "communicating-air-handlers": pack(
    "communicating-air-handlers",
    "The indoor unit that talks to the condenser",
    "This air handler is the match for an ACiQ inverter heat pump. Multi-position, and not a generic box.",
    [
      { title: "Ordered as a pair", body: "The condenser and this air handler share a control language. We do not split the order." },
      { title: "The closet sets the direction", body: "Upflow or horizontal, whichever the return and the drain allow." },
      { title: "A starved return is loud", body: "We look at the filter and the return drop before the cabinet is committed." },
    ],
  ),
  "air-handlers": pack(
    "air-handlers",
    "The standard cabinet on the ducts",
    "FTM and the other ACiQ air handlers are the conventional indoor units for a split system that is not the inverter communicating pair.",
    [
      { title: "Match the outdoor unit", body: "Refrigerant and tonnage have to agree. The series code is how that match is written." },
      { title: "Measure the closet", body: "Width and orientation are not flexible on install day. We measure them on the quote." },
      { title: "Different from the inverter handler", body: "The communicating air handler for the high-efficiency condensers is its own product." },
    ],
  ),
  "evaporator-coils": pack(
    "evaporator-coils",
    "A new coil, matched to the condenser",
    "The coil is the indoor heat exchanger. Width, tonnage, and refrigerant have to fit the furnace and the outdoor unit together.",
    [
      { title: "The cabinet width is real", body: "A coil that does not fit the furnace opening is the wrong coil, even if the tons look right." },
      { title: "R-454B stays with R-454B", body: "A new condenser does not land on the old refrigerant. The coil changes with it." },
      { title: "Sometimes the outdoor unit is done too", body: "We will say when a coil-only job is honest and when it is a way to spend twice." },
    ],
  ),
  "heat-pump-package": pack(
    "heat-pump-package",
    "Heat and cool in the cabinet outside",
    "PHB4 is the 13.4 SEER2 packaged heat pump. It replaces a package unit. It does not become a split.",
    [
      { title: "The curb is the measurement", body: "Footprint and duct opening, on the roof or the pad. The new cabinet has to land on that opening." },
      { title: "Both modes", body: "A heat pump package has to heat and cool. We run both before we leave." },
      { title: "Gas is a different box", body: "If the old unit burned gas, the gas pack is the replacement, not this one." },
    ],
  ),
  "gas-pack": pack(
    "gas-pack",
    "Gas heat and cooling, one cabinet",
    "PGB4 is the gas pack: furnace and air conditioner in the outdoor unit, 13.4 SEER2, R-454B on the cooling circuit.",
    [
      { title: "Gas line, vent, and curb", body: "All three are part of ordering the unit. None of them are discovered after the crane is booked." },
      { title: "Fire it and cool it", body: "Burners and compressor both get a run. One of them working is not a finished install." },
      { title: "Dropping gas is a different quote", body: "A heat pump package is how you leave the gas behind. We will price that beside this if you want the comparison." },
    ],
  ),
  "packaged-air-conditioner": pack(
    "packaged-air-conditioner",
    "Cooling in the outdoor cabinet",
    "PAJ4 is the packaged air conditioner at 13.4 SEER2. It cools. It is not the gas pack and it is not the heat pump package.",
    [
      { title: "Know what the old unit did", body: "If the old cabinet heated with gas, this is the wrong replacement. We will quote the gas pack." },
      { title: "Same curb rules", body: "The opening and the ducts are measured before the unit is ordered." },
      { title: "Supply air, not just a compressor", body: "We check temperature in the house, not only that the outdoor fan is spinning." },
    ],
  ),
  "inverter-packaged-heat-pump": pack(
    "inverter-packaged-heat-pump",
    "A package unit that can ramp",
    "The inverter packaged heat pump is one cabinet with a variable compressor. The curb still has to fit.",
    [
      { title: "Different from PHB4", body: "PHB4 is the standard package heat pump. This one modulates. The sheet-metal opening does not care about that difference." },
      { title: "Heat and cool", body: "It is a heat pump. Gas heat is not in this cabinet." },
      { title: "Electrical included in the look", body: "The breaker and the wire have to match the new unit. We read them on site." },
    ],
  ),
  "programmable-thermostat": pack(
    "programmable-thermostat",
    "A schedule, on the wall",
    "The ACiQ programmable thermostat is a control. It does not add heating or cooling the equipment does not already have.",
    [
      { title: "It has to match", body: "Heat pumps, furnaces, and air handlers do not all use the same terminals. We confirm the equipment first." },
      { title: "The wires get labeled", body: "A wrong reversing-valve wire is how a heat pump runs backwards. That does not happen on our installs." },
      { title: "Set the day", body: "Wake, leave, home, sleep. Or leave the programming with you." },
    ],
  ),
  "smart-thermostat": pack(
    "smart-thermostat",
    "The ACiQ stat with an app",
    "Remote changes and a schedule, for ACiQ equipment that can use this thermostat. The wire in the wall still has to be right.",
    [
      { title: "Compatibility first", body: "A smart stat on equipment that cannot talk to it is a decoration. We check the model." },
      { title: "It needs a common", body: "Most of these want a C wire. If the cable in the wall does not have one, that is part of the quote." },
      { title: "It will not fix airflow", body: "A room with no air still has no air. The ducts are a different job." },
    ],
  ),
  "wired-mini-split-thermostat": pack(
    "wired-mini-split-thermostat",
    "The mini-split control that stays on the wall",
    "This wired stat is for a compatible ACiQ indoor unit when the handheld remote is not how you want to run the room.",
    [
      { title: "Not every head", body: "The indoor model has to accept it. We read that model before the stat is ordered." },
      { title: "A wire, not a battery", body: "It runs back to the indoor unit. The path of that wire is said before the wall is opened." },
      { title: "It does not run the furnace", body: "Central systems use the other ACiQ thermostats. This one is the mini-split control." },
    ],
  ),
};

export function getProductShowcase(slug: string): ProductShowcase {
  const showcase = showcases[slug];
  if (!showcase) {
    throw new Error(`Missing product showcase for ${slug}`);
  }
  return showcase;
}
