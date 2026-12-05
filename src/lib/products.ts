export type ProductCategory = {
  slug: string;
  name: string;
  summary: string;
};

export type CatalogProduct = {
  slug: string;
  name: string;
  categorySlug: string;
  image: string;
};

export const productCategories: ProductCategory[] = [
  {
    slug: "ductless-mini-splits",
    name: "Mini Splits",
    summary:
      "Ductless heating and cooling for one room or several, with wall, ceiling, concealed, and floor indoor units.",
  },
  {
    slug: "high-efficiency-heat-pumps",
    name: "High-Efficiency Heat Pumps",
    summary:
      "Inverter heat pumps that tie into the ducts you already have, including cold-climate and R-32 systems.",
  },
  {
    slug: "central-split-systems",
    name: "Central Heating and Cooling",
    summary:
      "Air conditioners, heat pumps, gas furnaces, air handlers, and evaporator coils for a ducted house.",
  },
  {
    slug: "central-package-units",
    name: "Packaged Units",
    summary: "All-in-one cabinets for a rooftop curb or a concrete pad.",
  },
  {
    slug: "thermostats",
    name: "Thermostats",
    summary: "ACiQ controls, from a programmable stat to a smart one and a wired mini-split stat.",
  },
];

export const catalogProducts: CatalogProduct[] = [
  { slug: "essentials-single-zone", name: "Essentials Single Zone", categorySlug: "ductless-mini-splits", image: "/products/essentials-single-zone.webp" },
  { slug: "single-zone-standard", name: "Single Zone Standard", categorySlug: "ductless-mini-splits", image: "/products/single-zone-standard.webp" },
  { slug: "single-zone-extreme", name: "Single Zone Extreme", categorySlug: "ductless-mini-splits", image: "/products/single-zone-extreme.webp" },
  { slug: "multi-zone-standard", name: "Multi-Zone Standard", categorySlug: "ductless-mini-splits", image: "/products/multi-zone-standard.webp" },
  { slug: "multi-zone-extreme", name: "Multi-Zone Extreme", categorySlug: "ductless-mini-splits", image: "/products/multi-zone-extreme.webp" },
  { slug: "ceiling-cassette", name: "Ceiling Cassette", categorySlug: "ductless-mini-splits", image: "/products/ceiling-cassette.webp" },
  { slug: "slim-ceiling-cassette", name: "Slim Ceiling Cassette", categorySlug: "ductless-mini-splits", image: "/products/slim-ceiling-cassette.webp" },
  { slug: "concealed-duct", name: "Concealed Duct Air Handler", categorySlug: "ductless-mini-splits", image: "/products/concealed-duct.webp" },
  { slug: "floor-mount", name: "Floor Mount Air Handler", categorySlug: "ductless-mini-splits", image: "/products/floor-mount.webp" },
  { slug: "standard-heat-pump", name: "Standard Series Heat Pump", categorySlug: "high-efficiency-heat-pumps", image: "/products/standard-heat-pump.webp" },
  { slug: "extreme-heat-pump", name: "Extreme Series Heat Pump", categorySlug: "high-efficiency-heat-pumps", image: "/products/extreme-heat-pump.webp" },
  { slug: "extreme-plus-heat-pump", name: "Extreme+ Heat Pump", categorySlug: "high-efficiency-heat-pumps", image: "/products/extreme-plus-heat-pump.webp" },
  { slug: "r32-heat-pump", name: "R32 High-Efficiency Heat Pump", categorySlug: "high-efficiency-heat-pumps", image: "/products/r32-heat-pump.webp" },
  { slug: "essentials-central-heat-pump", name: "Essentials Central Heat Pump", categorySlug: "high-efficiency-heat-pumps", image: "/products/essentials-central-heat-pump.webp" },
  { slug: "top-discharge-heat-pump", name: "Top Discharge Heat Pump Split", categorySlug: "high-efficiency-heat-pumps", image: "/products/top-discharge-heat-pump.webp" },
  { slug: "top-discharge-heat-pump-r32", name: "Top Discharge Heat Pump Split R32", categorySlug: "high-efficiency-heat-pumps", image: "/products/top-discharge-heat-pump-r32.webp" },
  { slug: "high-efficiency-air-conditioner", name: "High-Efficiency Air Conditioner", categorySlug: "high-efficiency-heat-pumps", image: "/products/high-efficiency-air-conditioner.webp" },
  { slug: "central-air-conditioners", name: "Central Air Conditioners", categorySlug: "central-split-systems", image: "/products/central-air-conditioners.webp" },
  { slug: "central-heat-pumps", name: "Central Heat Pumps", categorySlug: "central-split-systems", image: "/products/central-heat-pumps.webp" },
  { slug: "select-80-furnace", name: "Select Series 80% Furnace", categorySlug: "central-split-systems", image: "/products/select-80-furnace.webp" },
  { slug: "select-96-furnace", name: "Select Series 96% Furnace", categorySlug: "central-split-systems", image: "/products/select-96-furnace.webp" },
  { slug: "gas-furnaces", name: "Gas Furnaces", categorySlug: "central-split-systems", image: "/products/gas-furnaces.webp" },
  { slug: "communicating-air-handlers", name: "Communicating Air Handlers", categorySlug: "central-split-systems", image: "/products/communicating-air-handlers.webp" },
  { slug: "air-handlers", name: "Air Handlers", categorySlug: "central-split-systems", image: "/products/air-handlers.webp" },
  { slug: "evaporator-coils", name: "Evaporator Coils", categorySlug: "central-split-systems", image: "/products/evaporator-coils.webp" },
  { slug: "heat-pump-package", name: "Heat Pump Packaged Unit", categorySlug: "central-package-units", image: "/products/heat-pump-package.webp" },
  { slug: "gas-pack", name: "Gas Pack", categorySlug: "central-package-units", image: "/products/gas-pack.webp" },
  { slug: "packaged-air-conditioner", name: "Packaged Air Conditioner", categorySlug: "central-package-units", image: "/products/packaged-air-conditioner.webp" },
  { slug: "inverter-packaged-heat-pump", name: "Inverter Packaged Heat Pump", categorySlug: "central-package-units", image: "/products/inverter-packaged-heat-pump.webp" },
  { slug: "programmable-thermostat", name: "Programmable Thermostat", categorySlug: "thermostats", image: "/products/programmable-thermostat.webp" },
  { slug: "smart-thermostat", name: "Smart Thermostat", categorySlug: "thermostats", image: "/products/smart-thermostat.webp" },
  { slug: "wired-mini-split-thermostat", name: "Wired Mini-Split Thermostat", categorySlug: "thermostats", image: "/products/wired-mini-split-thermostat.webp" },
];

export function getCategory(slug: string) {
  return productCategories.find((category) => category.slug === slug);
}

export function productsInCategory(slug: string) {
  return catalogProducts.filter((product) => product.categorySlug === slug);
}

export function getProduct(categorySlug: string, slug: string) {
  return catalogProducts.find(
    (product) => product.categorySlug === categorySlug && product.slug === slug,
  );
}

export function categoryPath(slug: string) {
  return `/products/${slug}`;
}

export function productPath(product: Pick<CatalogProduct, "slug" | "categorySlug">) {
  return `/products/${product.categorySlug}/${product.slug}`;
}

export function productScenes(slug: string) {
  return {
    hero: `/products/scenes/${slug}-hero.jpg`,
    secondary: `/products/scenes/${slug}-install.jpg`,
  };
}
