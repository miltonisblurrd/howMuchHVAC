export type ProductSpec = { label: string; value: string };

export type ProductDetail = {
  summary: string;
  sizes: string[];
  specs: ProductSpec[];
  points: string[];
};

const notSure = "Not sure yet";

function detail(
  summary: string,
  sizes: string[],
  specs: ProductSpec[],
  points: string[],
): ProductDetail {
  return { summary, sizes: [...sizes, notSure], specs, points };
}

export const productDetails: Record<string, ProductDetail> = {
  "essentials-single-zone": detail(
    "ACiQ Essentials is a single-zone wall mini-split that shows up as a kit: indoor head, outdoor unit, remote, and a 16-foot line set.",
    ["9,000 BTU", "12,000 BTU", "18,000 BTU", "24,000 BTU", "36,000 BTU"],
    [
      { label: "Style", value: "Single-zone wall mount" },
      { label: "Efficiency", value: "Up to 20 SEER2" },
      { label: "Refrigerant", value: "R-454B" },
      { label: "Line set", value: "16 ft included" },
    ],
    [
      "Heats and cools one room. Sizes run from a small bedroom up to a large open room.",
      "The current Essentials systems use R-454B and include Wi-Fi through the ACiQ app.",
      "How Much? can sell the equipment, install it, or both. Andy matches the BTU to the room, not to a guess.",
    ],
  ),
  "single-zone-standard": detail(
    "A single-zone ACiQ wall system for a room that needs its own heat and cool, with a condenser built for milder heating weather.",
    ["9,000 BTU", "12,000 BTU", "18,000 BTU", "24,000 BTU", "30,000 BTU", "36,000 BTU"],
    [
      { label: "Style", value: "Single-zone wall mount" },
      { label: "Refrigerant", value: "R-454B on current models" },
      { label: "Control", value: "Wi-Fi remote" },
    ],
    [
      "One indoor head and one outdoor unit.",
      "The right pick when the room is simple and you do not need heating down to 22 below.",
      "How Much? sizes it to the room and sets the outdoor unit where it will not sit outside a bedroom window.",
    ],
  ),
  "single-zone-extreme": detail(
    "ACiQ Single Zone Extreme keeps heating when it is far below freezing and still cools through a Southern California heat wave.",
    ["9,000 BTU", "12,000 BTU", "18,000 BTU", "24,000 BTU", "36,000 BTU", "48,000 BTU", "60,000 BTU"],
    [
      { label: "Style", value: "Single-zone, several indoor styles" },
      { label: "Heating", value: "Down to -22 F" },
      { label: "Cooling", value: "Up to 122 F" },
      { label: "Refrigerant", value: "R-454B on current models" },
    ],
    [
      "Pairs with a wall head, ceiling cassette, slim cassette, concealed duct, or floor mount.",
      "Built for houses that still need real heat on cold nights.",
      "Registered ACiQ coverage on this family is 12 years on the compressor and 7 years on parts.",
    ],
  ),
  "multi-zone-standard": detail(
    "One ACiQ outdoor unit with more than one indoor head, for a house that has two or three problem rooms instead of one.",
    ["18,000 BTU, up to 2 heads", "27,000 BTU, up to 3 heads", "36,000 BTU, up to 4 heads", "48,000 BTU, up to 5 heads", "55,000 BTU, up to 5 heads"],
    [
      { label: "Style", value: "Multi-zone ductless" },
      { label: "Heating", value: "About -13 F to 75 F" },
      { label: "Cooling", value: "About 5 F to 122 F" },
    ],
    [
      "Each head has its own temperature. They share one condenser.",
      "Current condensers are offered in R-454B. The outdoor unit has to match the zone count and the line lengths.",
      "Andy measures the path from each head to the pad before anyone orders line set.",
    ],
  ),
  "multi-zone-extreme": detail(
    "The cold-climate multi-zone. Several rooms, one outdoor unit, and heating that is still doing the job at 22 below.",
    ["18,000 BTU, up to 2 heads", "27,000 BTU, up to 3 heads", "36,000 BTU, up to 4 heads", "48,000 BTU, up to 5 heads", "55,000 BTU, up to 5 heads"],
    [
      { label: "Style", value: "Multi-zone ductless" },
      { label: "Heating", value: "Down to -22 F" },
      { label: "Cooling", value: "Up to about 122 F" },
    ],
    [
      "Heads can be wall, cassette, slim cassette, concealed duct, or floor mount.",
      "A small condenser does not get the same total line length as a large one.",
      "How Much? lays the zones out on site so the last room is not the one that suffers.",
    ],
  ),
  "ceiling-cassette": detail(
    "A flush ceiling indoor unit. Once it is in, the grille is what you see, and air comes out in four directions.",
    ["9,000 BTU", "12,000 BTU", "18,000 BTU", "24,000 BTU", "36,000 BTU", "48,000 BTU"],
    [
      { label: "Style", value: "Ceiling cassette" },
      { label: "Air", value: "4-way supply" },
      { label: "Refrigerant", value: "R-454B on current MC models" },
    ],
    [
      "Fits a ceiling where a wall head would land on art, a window, or a cabinet.",
      "A condensate pump is built in. The decorative grille comes with it.",
      "It still needs a matching single-zone or multi-zone condenser. The cassette is the indoor piece.",
    ],
  ),
  "slim-ceiling-cassette": detail(
    "A thinner cassette that fits between 16-inch joists. Air leaves in one direction instead of four.",
    ["6,000 BTU", "9,000 BTU", "12,000 BTU", "18,000 BTU"],
    [
      { label: "Style", value: "Slim ceiling cassette" },
      { label: "Air", value: "One-way supply" },
      { label: "Joists", value: "Fits 16-inch centers" },
    ],
    [
      "Use it when a standard cassette is too deep for the ceiling.",
      "The grille is the only part that shows after the unit is in.",
      "It pairs with a compatible ACiQ condenser. How Much? confirms the match before it is ordered.",
    ],
  ),
  "concealed-duct": detail(
    "A ducted indoor unit that hides above the ceiling and feeds short runs to the rooms you want on that zone.",
    ["9,000 BTU", "12,000 BTU", "18,000 BTU", "24,000 BTU", "36,000 BTU", "48,000 BTU", "60,000 BTU"],
    [
      { label: "Style", value: "Concealed duct air handler" },
      { label: "Install", value: "Above the ceiling" },
    ],
    [
      "The equipment stays out of sight. Supply and return grilles are what the room shows.",
      "One concealed unit can serve more than one room when the short ducts are planned for it.",
      "Static pressure and the duct runs decide the size. That is a site measurement.",
    ],
  ),
  "floor-mount": detail(
    "An indoor unit that sits low on the wall, for a room where a high wall head or a ceiling cassette will not work.",
    ["9,000 BTU", "12,000 BTU", "18,000 BTU", "24,000 BTU", "36,000 BTU", "48,000 BTU", "60,000 BTU"],
    [
      { label: "Style", value: "Floor-mount air handler" },
      { label: "Place", value: "Low on the wall" },
    ],
    [
      "Useful under a window or in a room with a sloped ceiling.",
      "It is still a mini-split head. It needs a matching outdoor unit.",
      "How Much? checks clearance at the floor so furniture and drapes are not blocking the discharge.",
    ],
  ),
  "standard-heat-pump": detail(
    "An ACiQ inverter condenser matched to a communicating air handler, tied into the ducts the house already has.",
    ["1.5 ton", "2 ton", "2.5 ton", "3 ton", "4 ton", "5 ton"],
    [
      { label: "Style", value: "Ducted inverter heat pump" },
      { label: "Indoor", value: "Communicating air handler" },
    ],
    [
      "The outdoor unit ramps instead of slamming on and off.",
      "It uses the existing ductwork when the ducts are in good shape.",
      "Tonnage is matched to the house after Andy sees the ducts, the electrical, and the pad or the roof.",
    ],
  ),
  "extreme-heat-pump": detail(
    "The ducted Extreme heat pump. It is the central system ACiQ builds for heating that still has to work when the temperature drops hard.",
    ["2 ton", "3 ton", "4 ton", "5 ton"],
    [
      { label: "Style", value: "Ducted cold-climate heat pump" },
      { label: "Heating", value: "Down to -22 F" },
      { label: "Cooling", value: "Up to 122 F" },
    ],
    [
      "Pairs with an ACiQ air handler, or with a coil and a gas furnace when the house wants dual fuel.",
      "The condenser is inverter-driven, so it tracks the load instead of short-cycling.",
      "How Much? confirms the ducts can move the air this system is built to deliver.",
    ],
  ),
  "extreme-plus-heat-pump": detail(
    "Extreme+ is the step up in the ducted cold-climate line. Same job as Extreme, with the higher indoor equipment.",
    ["1.5 ton", "2 ton", "2.5 ton", "3 ton", "4 ton", "5 ton"],
    [
      { label: "Style", value: "Ducted cold-climate heat pump" },
      { label: "Heating", value: "Down to -22 F" },
      { label: "Cooling", value: "Up to 122 F" },
    ],
    [
      "Andy puts Extreme and Extreme+ next to each other so the price is a difference you can see.",
      "It can pair with an air handler, or with a coil and a furnace for dual fuel.",
      "If the house would perform the same on the standard Extreme, we will say so.",
    ],
  ),
  "r32-heat-pump": detail(
    "A ducted ACiQ heat pump charged with R-32. It heats down to 22 below and cools through extreme outdoor heat.",
    ["2 ton", "3 ton", "4 ton", "5 ton"],
    [
      { label: "Style", value: "Ducted inverter heat pump" },
      { label: "Refrigerant", value: "R-32" },
      { label: "Heating", value: "Down to -22 F" },
      { label: "Cooling", value: "From about 5 F to 129 F" },
    ],
    [
      "Cooling capacity on this family runs from about 24,000 to 55,000 BTU depending on the tonnage.",
      "Registered coverage is 12 years on the compressor and 7 years on parts.",
      "The air handler has to be the matching R-32 piece. We do not mix it with an older coil.",
    ],
  ),
  "essentials-central-heat-pump": detail(
    "The Essentials central heat pump. A ducted R-32 inverter system for a house that wants the simpler ACiQ central package.",
    ["1.5 ton", "2 ton", "2.5 ton", "3 ton", "4 ton", "5 ton"],
    [
      { label: "Style", value: "Ducted inverter heat pump" },
      { label: "Refrigerant", value: "R-32" },
    ],
    [
      "Condenser and air handler are sold as a matched pair.",
      "It ties into existing ducts when those ducts can carry the air.",
      "How Much? walks the electrical and the pad before the equipment is ordered.",
    ],
  ),
  "top-discharge-heat-pump": detail(
    "A top-discharge ACiQ split. The fan blows up, which matters when the condenser has to sit close to a wall or under a deck.",
    ["2 ton", "3 ton", "4 ton", "5 ton"],
    [
      { label: "Style", value: "Top-discharge split heat pump" },
      { label: "Refrigerant", value: "R-454B" },
    ],
    [
      "Inverter compressor, matched to a top-discharge air handler.",
      "A fit when a side-discharge cube will not clear the setbacks.",
      "Andy checks discharge clearance above the unit, not just the pad size.",
    ],
  ),
  "top-discharge-heat-pump-r32": detail(
    "The same top-discharge split, built on R-32. Fan on top, inverter compressor, ducted indoor unit.",
    ["2 ton", "3 ton", "4 ton", "5 ton"],
    [
      { label: "Style", value: "Top-discharge split heat pump" },
      { label: "Refrigerant", value: "R-32" },
      { label: "Efficiency", value: "About 15.2 SEER2" },
    ],
    [
      "Use this when the job is specified for R-32 and the condenser has to discharge upward.",
      "The indoor unit has to be the matching top-discharge air handler.",
      "How Much? confirms refrigerant and tonnage together. They are not separate guesses.",
    ],
  ),
  "high-efficiency-air-conditioner": detail(
    "An ACiQ high-efficiency condenser for a house that cools with an air conditioner and heats with a furnace.",
    ["1.5 ton", "2 ton", "2.5 ton", "3 ton", "3.5 ton", "4 ton", "4.5 ton", "5 ton"],
    [
      { label: "Style", value: "Central air conditioner" },
      { label: "Refrigerant", value: "R-454B on current B models" },
    ],
    [
      "It is cooling only. The furnace or air handler does the heating.",
      "The coil has to match this condenser. A leftover R-410A coil is not a match.",
      "Tonnage follows the house and the ducts, then the series.",
    ],
  ),
  "central-air-conditioners": detail(
    "ACiQ's standard central condensers. Single-stage and two-stage air conditioners for a ducted house.",
    ["R4A4S", "R4A5S", "R5A4S", "R5A5S", "H4A7T", "N4A7T", "HVA9"],
    [
      { label: "Style", value: "Central air conditioner" },
      { label: "Example", value: "R4A5S is 14.3 SEER2 single stage" },
    ],
    [
      "These are the workhorse condensers, not the inverter high-efficiency line.",
      "The series on the quote is the family. The tonnage is picked after the house is seen.",
      "How Much? matches the coil and the furnace airflow to the condenser before it is ordered.",
    ],
  ),
  "central-heat-pumps": detail(
    "ACiQ's standard central heat pumps, from single-stage equipment up to a two-stage communicating condenser.",
    ["R4H5S", "R5H5S", "H4H7T", "N4H7T", "HVH8"],
    [
      { label: "Style", value: "Central heat pump" },
      { label: "Example", value: "H4H7T is 17 SEER2 two-stage communicating" },
    ],
    [
      "A heat pump, so the same outdoor unit heats and cools through the ducts.",
      "Communicating models need a compatible indoor control. Andy confirms that before the order.",
      "If the house needs heating far below freezing, the Extreme ducted line is the conversation instead.",
    ],
  ),
  "select-80-furnace": detail(
    "ACiQ Select 80% is a single-stage gas furnace. It is the straight replacement when the house heats with gas and the vent is already an 80% vent.",
    ["Single stage, 80% AFUE"],
    [
      { label: "Style", value: "Gas furnace" },
      { label: "AFUE", value: "80%" },
      { label: "Stages", value: "Single stage" },
    ],
    [
      "Input is sized in BTU, not tons. Andy matches it to the coil and the outdoor unit if those are part of the job.",
      "An 80% furnace uses a metal vent. We do not put it on a vent built for a condensing furnace.",
      "How Much? stands behind the install. The furnace still has to fit the closet and the return.",
    ],
  ),
  "select-96-furnace": detail(
    "ACiQ Select 96% is a two-stage condensing gas furnace. Higher efficiency, and it needs the vent and the drain that come with that.",
    ["Two stage, 96% AFUE"],
    [
      { label: "Style", value: "Gas furnace" },
      { label: "AFUE", value: "96%" },
      { label: "Stages", value: "Two stage" },
    ],
    [
      "Two stages so the furnace can run longer and quieter on mild days.",
      "A condensing furnace makes water. The drain and the PVC vent have to be real, not improvised.",
      "We compare it with the 80% Select when the existing vent would have to be rebuilt.",
    ],
  ),
  "gas-furnaces": detail(
    "The rest of the ACiQ gas furnace line: variable-speed, communicating, and modulating models beyond the two Select series.",
    ["G97CMN 97% modulating", "G96CTN 96% communicating", "G96VTN 96% variable speed", "G80CTL 80% communicating", "N96MSN 96% single stage", "N80MSN 80% single stage", "R92MSN 92% single stage"],
    [
      { label: "Style", value: "Gas furnace" },
      { label: "Range", value: "80% to 97% AFUE" },
    ],
    [
      "The model on the quote is the series. The BTU input is picked for the house.",
      "Variable-speed blowers matter for comfort and for the coil they are paired with.",
      "How Much? will not step you up to modulating equipment if a two-stage furnace does the same job in your ducts.",
    ],
  ),
  "communicating-air-handlers": detail(
    "The air handler that talks to an ACiQ inverter condenser. It is the indoor half of the high-efficiency ducted systems.",
    ["2 ton", "3 ton", "4 ton", "5 ton"],
    [
      { label: "Style", value: "Communicating air handler" },
      { label: "Pairs with", value: "ACiQ inverter heat pumps" },
    ],
    [
      "Multi-position, so it can stand, hang, or sit the way the closet allows.",
      "It is not a generic air handler. The outdoor unit has to be the matching ACiQ condenser.",
      "We check the return, the electrical, and the drain before it is ordered.",
    ],
  ),
  "air-handlers": detail(
    "ACiQ's standard multi-position air handlers for a conventional split system.",
    ["FTM variable speed", "FTMA5", "FJM", "FHMA5", "FCM"],
    [
      { label: "Style", value: "Multi-position air handler" },
      { label: "Example", value: "FTM is variable-speed multi-position" },
    ],
    [
      "The indoor blower and coil cabinet for a ducted air conditioner or heat pump.",
      "The series has to match the outdoor unit's refrigerant and capacity.",
      "How Much? measures the closet and the return drop before anything is ordered.",
    ],
  ),
  "evaporator-coils": detail(
    "A cased evaporator coil for an ACiQ central system that needs a new coil matched to the condenser and the furnace.",
    ["2 ton", "3 ton", "4 ton", "5 ton"],
    [
      { label: "Style", value: "Cased evaporator coil" },
      { label: "Refrigerant", value: "Matched to the outdoor unit" },
    ],
    [
      "Width and tonnage have to fit the furnace or air handler, not just the condenser.",
      "Current ACiQ coils include R-454B cased coils. An old R-410A coil is a different part.",
      "A new coil is not a new system. We say so when the outdoor unit should be replaced with it.",
    ],
  ),
  "heat-pump-package": detail(
    "A packaged heat pump. Heating and cooling live in one cabinet, on a curb or a pad.",
    ["PHB4 13.4 SEER2", "PHD4"],
    [
      { label: "Style", value: "Packaged heat pump" },
      { label: "Example", value: "PHB4 is 13.4 SEER2" },
    ],
    [
      "It replaces a package unit. It does not turn a package house into a split.",
      "The curb, the duct opening, and the electrical have to match before it is ordered.",
      "How Much? measures the existing cabinet so the new one lands on the same opening.",
    ],
  ),
  "gas-pack": detail(
    "A gas pack. The furnace and the air conditioner share one outdoor cabinet.",
    ["PGB4 13.4 SEER2", "PGD4"],
    [
      { label: "Style", value: "Gas packaged unit" },
      { label: "Example", value: "PGB4 is 13.4 SEER2, R-454B" },
    ],
    [
      "Gas heat and electric cooling in one box, for a roof curb or a pad.",
      "The gas line, the vent, and the curb are part of the job, not extras discovered on install day.",
      "We compare it with a heat pump package when the house can drop the gas.",
    ],
  ),
  "packaged-air-conditioner": detail(
    "A packaged air conditioner. Cooling is in the cabinet. Heat, if the house has it, is a separate furnace or heat strip.",
    ["PAJ4 13.4 SEER2", "PAM4"],
    [
      { label: "Style", value: "Packaged air conditioner" },
      { label: "Example", value: "PAJ4 is 13.4 SEER2" },
    ],
    [
      "A straight swap for an old package air conditioner.",
      "If the house also needs heat in that cabinet, the gas pack or the heat pump package is the other conversation.",
      "Curb size and duct connection are measured first.",
    ],
  ),
  "inverter-packaged-heat-pump": detail(
    "ACiQ's inverter packaged heat pump. One cabinet, variable-speed compressor, for a curb or a pad that can take it.",
    ["Inverter packaged heat pump"],
    [
      { label: "Style", value: "Inverter packaged heat pump" },
      { label: "Compressor", value: "Inverter" },
    ],
    [
      "The packaged unit that ramps, instead of a single-stage package that is only on or off.",
      "It still has to fit the existing curb and the duct opening.",
      "How Much? confirms tonnage and electrical on site. The photo is not the size.",
    ],
  ),
  "programmable-thermostat": detail(
    "The ACiQ programmable thermostat. A wall control with a schedule, for a system that does not need an app.",
    ["This thermostat"],
    [
      { label: "Style", value: "Programmable thermostat" },
      { label: "Brand", value: "ACiQ" },
    ],
    [
      "A control, not a heating and cooling system by itself.",
      "It has to match the equipment it is switching. Andy confirms that before it is on the quote.",
      "How Much? can set the schedule when the stat goes in with a new system.",
    ],
  ),
  "smart-thermostat": detail(
    "The ACiQ smart thermostat. Scheduling and remote control for a compatible ACiQ system.",
    ["This thermostat"],
    [
      { label: "Style", value: "Smart thermostat" },
      { label: "Brand", value: "ACiQ" },
    ],
    [
      "Useful when the equipment can talk to it. Not every furnace can.",
      "The screen is the wall control. The app is the extra, not a substitute for a working stat.",
      "How Much? confirms compatibility before anyone orders it.",
    ],
  ),
  "wired-mini-split-thermostat": detail(
    "A wired wall thermostat for an ACiQ mini-split, when the handheld remote is not the control you want on the wall.",
    ["This thermostat"],
    [
      { label: "Style", value: "Wired mini-split thermostat" },
      { label: "Fits", value: "Compatible ACiQ indoor units" },
    ],
    [
      "It mounts on the wall and wires to the indoor unit. It is not a universal smart stat.",
      "Ceiling cassettes and other heads call for it when a remote is easy to lose.",
      "How Much? checks the indoor model before the stat is ordered.",
    ],
  ),
};

export function getProductDetail(slug: string) {
  return productDetails[slug];
}

export type StoryBit = { title: string; body: string };
export type ProductStory = {
  installTitle: string;
  installBody: string;
  steps: StoryBit[];
  facts: StoryBit[];
  bands: StoryBit[];
  faqs: { question: string; answer: string }[];
};

function story(
  installTitle: string,
  installBody: string,
  steps: StoryBit[],
  facts: StoryBit[],
  bands: StoryBit[],
  faqs: { question: string; answer: string }[],
): ProductStory {
  return { installTitle, installBody, steps, facts, bands, faqs };
}

const quoteFaq = {
  question: "Can How Much? install it?",
  answer: "Yes. Andy can sell the equipment, install it, or both. The quote says which one you are asking for.",
};

export const productStories: Record<string, ProductStory> = {
  "essentials-single-zone": story(
    "The kit includes the line set",
    "Essentials arrives as a matched indoor and outdoor pair with a 16-foot line set and a remote. How Much? can mount it, or a careful homeowner can. Either way the size has to fit the room.",
    [
      { title: "Set the head", body: "The wall unit goes high enough to throw air across the room, on a solid surface, clear of the bed and the sofa." },
      { title: "Run the line", body: "The included line set connects the head to the outdoor unit. Power and a drain are part of the same path." },
      { title: "Start it", body: "Once it is powered and the outdoor unit is set, that room has its own heat and cool." },
    ],
    [
      { title: "Up to 20 SEER2", body: "Essentials is the efficiency tier ACiQ puts on this kit, not a separate upsell." },
      { title: "9,000 to 36,000 BTU", body: "Five sizes. A bedroom and a garage are not the same box." },
      { title: "R-454B", body: "The current Essentials systems are built on R-454B." },
      { title: "Wi-Fi", body: "The head works with the ACiQ app, plus Alexa or Google on the models that list it." },
    ],
    [
      { title: "One room", body: "This does not condition the rest of the house. The ducts you already have stay as they are." },
      { title: "Warranty is registration", body: "Essentials coverage is 6 years on the compressor and 4 years on parts after the unit is registered." },
    ],
    [
      { question: "Does the box include the line set?", answer: "Yes. Essentials includes a 16-foot line set, the remote, and the usual install kit. Electrical wire is separate." },
      { question: "Will it heat a cold night?", answer: "It heats, and the published range is roughly down to about -4 F. If the house needs heat at 22 below, Single Zone Extreme is the other ACiQ system." },
      quoteFaq,
    ],
  ),
  "single-zone-standard": story(
    "One head, one outdoor unit",
    "Standard is the single-zone wall system for a room that needs its own temperature without the cold-climate equipment.",
    [
      { title: "Place the head", body: "High on a clear wall, aimed across the room, not at the pillow." },
      { title: "Set the condenser", body: "On a pad or a bracket, with room to breathe and a path for the line set that is actually that long." },
      { title: "Power and start", body: "How Much? wires it, starts it, and leaves the room holding the setpoint." },
    ],
    [
      { title: "Single zone", body: "One indoor head. A second room is a different model." },
      { title: "Up to 36,000 BTU", body: "Sizes cover a small room through a large open one." },
      { title: "R-454B", body: "Current Standard systems are on R-454B." },
      { title: "Wi-Fi remote", body: "The temperature can be changed from the remote or the phone." },
    ],
    [
      { title: "Not the cold-climate unit", body: "If heating at very low outdoor temperatures is the point, Extreme is the ACiQ line for that." },
    ],
    [
      { question: "How is this different from Essentials?", answer: "Essentials is the kit with the included 16-foot line set and the simpler feature list. Standard is the broader single-zone wall family. Andy will say which one fits the room." },
      quoteFaq,
    ],
  ),
  "single-zone-extreme": story(
    "Heat when it is 22 below",
    "Extreme is the single-zone system ACiQ rates for heating down to -22 F and cooling up to 122 F. The indoor piece can be a wall head or one of the other ACiQ styles.",
    [
      { title: "Pick the indoor style", body: "Wall, cassette, slim cassette, concealed duct, or floor mount. The room decides, not the brochure." },
      { title: "Match the condenser", body: "The outdoor unit is sized to that head. A 9,000 BTU room does not get a 60,000 BTU condenser." },
      { title: "Start it in both modes", body: "We run heat and cool before we leave, so the first cold night is not the test." },
    ],
    [
      { title: "-22 F", body: "Published heating operation goes down to -22 F outdoors." },
      { title: "122 F", body: "Published cooling operation goes up to 122 F outdoors." },
      { title: "Up to 60,000 BTU", body: "The family runs from 9,000 BTU through 60,000 BTU." },
      { title: "12 and 7", body: "With registration, compressor coverage is 12 years and parts coverage is 7." },
    ],
    [
      { title: "Gold fin", body: "The outdoor coil is coated so coastal air does not eat bare aluminum as fast." },
      { title: "Leak sense", body: "These condensers include leak detection. A loss of charge should not be a surprise months later." },
    ],
    [
      { question: "Can the indoor unit be a cassette?", answer: "Yes. Extreme single-zone condensers pair with wall, ceiling cassette, slim cassette, concealed duct, and floor-mount heads." },
      quoteFaq,
    ],
  ),
  "multi-zone-standard": story(
    "Several rooms, one outdoor unit",
    "Standard multi-zone puts a head in each problem room and one condenser outside. The zone count and the line lengths have to match that condenser.",
    [
      { title: "Count the rooms", body: "Two heads is not the same condenser as five. We start with the rooms that are actually wrong." },
      { title: "Measure the lines", body: "An 18,000 BTU condenser does not get the same total line length as a 55,000 BTU condenser." },
      { title: "Set each head", body: "Each room keeps its own setpoint. Close the door and the air stays in that room." },
    ],
    [
      { title: "18,000 to 55,000 BTU", body: "Five condenser sizes, from two indoor units up to five." },
      { title: "About -13 F", body: "Standard multi-zone heating is published from about -13 F, not -22 F." },
      { title: "Cooling from 5 F", body: "Cooling operation is published from about 5 F up to 122 F." },
      { title: "Mixed heads", body: "Wall, cassette, slim cassette, concealed duct, and floor mount can share a condenser when the capacity adds up." },
    ],
    [
      { title: "The last room", body: "If the line run to the far bedroom is too long, that room is the one that suffers. We measure it first." },
    ],
    [
      { question: "How many rooms can one outdoor unit cover?", answer: "Up to two heads on 18,000 BTU, three on 27,000, four on 36,000, and five on 48,000 or 55,000. The BTU of the heads still has to fit the condenser." },
      quoteFaq,
    ],
  ),
  "multi-zone-extreme": story(
    "Cold-climate zones",
    "Extreme multi-zone is the same idea as Standard, with heating published down to -22 F. Use it when the rooms need heat on the cold nights, not only in October.",
    [
      { title: "Lay out the heads", body: "Each room gets the indoor style that fits the wall or the ceiling." },
      { title: "Size the condenser", body: "Zone count and combined BTU pick the outdoor unit. Line length is checked against that model." },
      { title: "Prove the far room", body: "We start every head, including the one with the longest line." },
    ],
    [
      { title: "-22 F", body: "Heating operation is published down to -22 F." },
      { title: "Up to five zones", body: "Condensers run from 18,000 BTU through 55,000 BTU." },
      { title: "Heads mix", body: "Wall, cassette, slim cassette, concealed, and floor mount are the indoor options." },
      { title: "How Much? lays it out", body: "The drawing comes before the order." },
    ],
    [
      { title: "Not a ducted system", body: "This does not use the attic ducts. Each room has its own head." },
    ],
    [
      { question: "When do I pick Extreme instead of Standard?", answer: "When heating at very low outdoor temperature is the reason for the system. Standard multi-zone is published to about -13 F. Extreme is published to -22 F." },
      quoteFaq,
    ],
  ),
  "ceiling-cassette": story(
    "The head lives in the ceiling",
    "The cassette sits in the ceiling and throws air in four directions. The grille is the only part left in the room. It still needs a matching ACiQ condenser.",
    [
      { title: "Open the ceiling", body: "The unit needs a cavity. It fits 24-inch joist spacing. Sixteen-inch spacing is a slim cassette conversation." },
      { title: "Connect it", body: "Line set, power, and the built-in condensate pump. The pump lifts water. The drain still has to go somewhere." },
      { title: "Set the grille", body: "The decorative grille finishes the ceiling. Then we start the zone." },
    ],
    [
      { title: "9,000 to 48,000 BTU", body: "Six sizes. The condenser has to match the one you pick." },
      { title: "Four-way air", body: "Supply leaves all four sides. Return comes through the center." },
      { title: "Pump included", body: "The cassette has a factory condensate pump." },
      { title: "Quiet", body: "The 12,000 BTU model is published as low as about 24 dB." },
    ],
    [
      { title: "R-454B", body: "Current MC ceiling cassettes are the R-454B indoor units." },
    ],
    [
      { question: "Will this fit my ceiling?", answer: "A standard cassette needs room between the joists, typically 24-inch centers. If the joists are 16 inches, look at the slim cassette." },
      quoteFaq,
    ],
  ),
  "slim-ceiling-cassette": story(
    "Thin enough for 16-inch joists",
    "The slim cassette is the one-way ceiling unit. It is built to fit a tighter joist bay than the four-way cassette.",
    [
      { title: "Check the bay", body: "Sixteen-inch centers are the reason this model exists. We measure before we open the ceiling." },
      { title: "Set the chassis", body: "The body hides above the drywall. The grille is the finish." },
      { title: "Aim the air", body: "Supply is one direction. The grille has to face the room, not the wall." },
    ],
    [
      { title: "6,000 to 18,000 BTU", body: "The slim family covers the smaller zones." },
      { title: "One-way air", body: "Return on one edge, supply on the other. It is not a four-way cassette." },
      { title: "Remote included", body: "A handheld remote comes with the indoor unit." },
      { title: "Needs a condenser", body: "This is the indoor piece. The outdoor unit is matched to it." },
    ],
    [
      { title: "Easier framing", body: "Skipping a joist cut is the whole point when the bay is already 16 inches." },
    ],
    [
      { question: "How is this different from the regular cassette?", answer: "The regular cassette is deeper, throws air four ways, and wants wider joist spacing. The slim unit is one-way and fits 16-inch centers." },
      quoteFaq,
    ],
  ),
  "concealed-duct": story(
    "Hidden above the ceiling",
    "A concealed duct air handler sits out of the room and feeds short ducts. Use it when you want mini-split efficiency without a head on the wall.",
    [
      { title: "Find the cavity", body: "The unit, the lines, and the ducts need a real space above the ceiling or in a soffit." },
      { title: "Plan the grilles", body: "Supply and return go where the air has to land, not where the joist happens to be open." },
      { title: "Match the condenser", body: "The indoor BTU and the static of those short ducts have to fit the outdoor unit." },
    ],
    [
      { title: "9,000 to 60,000 BTU", body: "The widest size range of the ACiQ indoor units." },
      { title: "Out of sight", body: "The room shows grilles, not a wall head." },
      { title: "More than one room", body: "Short ducts can split one unit across adjacent rooms when the layout allows it." },
      { title: "Static matters", body: "A long duct on a low-static unit will not move the air. We do not guess that." },
    ],
    [
      { title: "Still ductless outdoors", body: "The outdoor unit is a mini-split condenser. The ducts are only the short indoor runs." },
    ],
    [
      { question: "Is this a central system?", answer: "No. It is a mini-split indoor unit with short ducts. The whole house's attic duct system is a different ACiQ product." },
      quoteFaq,
    ],
  ),
  "floor-mount": story(
    "Low on the wall",
    "The floor mount sits at the bottom of the wall. It is the indoor unit for a room that cannot take a high head or a ceiling cassette.",
    [
      { title: "Clear the floor", body: "The discharge needs an open path. A sofa pushed against it is a blocked unit." },
      { title: "Mount it solid", body: "It carries its own weight low on the wall. The backing has to be real." },
      { title: "Connect the line", body: "Line set, drain, and power, then a matching condenser outside." },
    ],
    [
      { title: "9,000 to 60,000 BTU", body: "Sizes cover a small room through a large one." },
      { title: "Low discharge", body: "Air leaves near the floor and rises through the room." },
      { title: "Needs a condenser", body: "Single-zone or multi-zone, the outdoor unit is matched to this head." },
      { title: "How Much? places it", body: "Windows, drapes, and furniture get checked before the bracket goes up." },
    ],
    [
      { title: "Not a radiator swap by default", body: "It can sit where a radiator was, if the wall and the line path work. We look first." },
    ],
    [
      quoteFaq,
      { question: "Can this share an outdoor unit with a wall head?", answer: "Yes, on a multi-zone condenser, when the combined capacity and the line lengths fit that model." },
    ],
  ),
  "standard-heat-pump": story(
    "Inverter heat, on your ducts",
    "The Standard high-efficiency heat pump is a ducted split. The condenser modulates. The air handler attaches to the ducts you already have.",
    [
      { title: "Check the ducts", body: "A modulating system still needs ducts that can move the air. We do not hang new equipment on a crushed return." },
      { title: "Set the pair", body: "Condenser outside, communicating air handler on the furnace closet or the attic platform." },
      { title: "Balance and start", body: "Airflow, charge, and the thermostat get confirmed before we call it done." },
    ],
    [
      { title: "1.5 to 5 ton", body: "The family covers a small house through a large one. The house picks the tonnage." },
      { title: "Inverter", body: "The compressor ramps. It is not a single-stage unit that is only on or off." },
      { title: "Communicating indoor", body: "The air handler is matched to the condenser. A leftover air handler is not the pair." },
      { title: "Existing ducts", body: "This is the system for a house that already has ducts worth keeping." },
    ],
    [
      { title: "Electrical", body: "The disconnect, the breaker, and the wire have to fit the new unit. We look at the panel." },
    ],
    [
      { question: "Is this a mini-split?", answer: "No. The indoor unit ties into the ductwork. Mini-splits are the ductless category." },
      quoteFaq,
    ],
  ),
  "extreme-heat-pump": story(
    "Ducted heat for cold weather",
    "Extreme is the ducted heat pump ACiQ rates for heating down to -22 F and cooling up to 122 F. It uses the ducts. It does not ask you to put a head in every room.",
    [
      { title: "Confirm the heat load", body: "Cold-weather capacity is the reason to buy this. We size it for the heat the house actually needs." },
      { title: "Choose the indoor pair", body: "An ACiQ air handler, or a coil plus a gas furnace when dual fuel is the honest answer." },
      { title: "Start it in heat", body: "We do not leave a heating system proven only in cooling mode." },
    ],
    [
      { title: "-22 F", body: "Published heating operation goes down to -22 F." },
      { title: "122 F", body: "Published cooling operation goes up to 122 F." },
      { title: "2 to 5 ton", body: "Tonnage is the house, not a default." },
      { title: "Dual fuel", body: "A coil and a gas furnace can sit on the indoor side when gas heat should stay." },
    ],
    [
      { title: "Ducts still matter", body: "Low supply air in the back bedrooms is a duct problem. A new condenser will not paint over that." },
    ],
    [
      { question: "Do I still need a furnace?", answer: "Not always. If the heat load and the ducts can be met by the heat pump, the furnace can go. If they cannot, we quote dual fuel and say why." },
      quoteFaq,
    ],
  ),
  "extreme-plus-heat-pump": story(
    "The higher cold-climate split",
    "Extreme+ is the upper ducted cold-climate system. Andy shows it beside Extreme so the difference is equipment, not a label.",
    [
      { title: "Compare the two", body: "If Extreme would heat and cool the house the same way, we will tell you to buy Extreme." },
      { title: "Match the indoor unit", body: "Air handler, or coil and furnace. The indoor piece is part of the system, not a leftover." },
      { title: "Commission it", body: "Airflow, charge, and both modes get checked on site." },
    ],
    [
      { title: "-22 F to 122 F", body: "The published outdoor range matches the Extreme cold-climate claim." },
      { title: "1.5 to 5 ton", body: "A wider tonnage list than the base Extreme condensers." },
      { title: "Inverter", body: "Output tracks the load." },
      { title: "How Much? will say no", body: "The step up has to earn the quote." },
    ],
    [
      { title: "Same ducts", body: "A better condenser does not fix a disconnected branch in the attic." },
    ],
    [
      quoteFaq,
      { question: "What am I paying extra for?", answer: "The indoor and outdoor equipment in the Extreme+ pair. If that equipment would not change comfort in your house, we will not sell it to you as an upgrade." },
    ],
  ),
  "r32-heat-pump": story(
    "R-32, on the ducts",
    "This is the ducted R-32 heat pump. Heating is published down to -22 F. Cooling is published from about 5 F to 129 F.",
    [
      { title: "Match the refrigerant", body: "The air handler is the R-32 pair. We do not set this condenser on an R-410A coil." },
      { title: "Set the tonnage", body: "Two through five tons. The house, the ducts, and the electrical decide." },
      { title: "Register it", body: "The 12-year compressor and 7-year parts coverage depends on registration." },
    ],
    [
      { title: "R-32", body: "That is the refrigerant. It is not a drop-in for older equipment." },
      { title: "-22 F heat", body: "Published heating range starts at -22 F." },
      { title: "Up to 129 F cool", body: "Published cooling runs to about 129 F outdoors." },
      { title: "12 and 7", body: "Compressor and parts coverage after online registration." },
    ],
    [
      { title: "Sensors", body: "ACiQ describes a learning start that watches temperatures and duct pressure. We still verify airflow ourselves." },
    ],
    [
      { question: "Can this replace my gas furnace?", answer: "Sometimes. The heat load and the ducts decide. If gas should stay as backup, we quote the coil and the furnace instead of pretending the heat pump is the whole answer." },
      quoteFaq,
    ],
  ),
  "essentials-central-heat-pump": story(
    "The simpler ducted inverter",
    "Essentials central is the R-32 ducted pair for a house that wants inverter equipment without stepping into the Extreme line.",
    [
      { title: "Look at the ducts", body: "Same rule as every central system. The ducts have to be able to use the new airflow." },
      { title: "Set the matched pair", body: "The condenser and the air handler are ordered together." },
      { title: "Start both modes", body: "Heat and cool get run before we leave." },
    ],
    [
      { title: "R-32", body: "The Essentials central models are the E-32 pairs." },
      { title: "1.5 to 5 ton", body: "From a small house to a large one." },
      { title: "Inverter", body: "The compressor modulates." },
      { title: "Matched indoor", body: "The air handler in the pair is part of the system." },
    ],
    [
      { title: "Not Extreme", body: "If the job is heating at -22 F, say so. That is the Extreme or R-32 high-efficiency conversation." },
    ],
    [
      quoteFaq,
      { question: "Is this the same as the mini-split Essentials kit?", answer: "No. This one uses the home's ducts. The mini-split Essentials is a wall head and a small outdoor unit for one room." },
    ],
  ),
  "top-discharge-heat-pump": story(
    "The fan blows up",
    "Top discharge matters when the condenser is against a wall, under a deck, or in a side yard that cannot take air blowing sideways.",
    [
      { title: "Check the overhead", body: "Air leaves the top. A low deck or a cover will stall it. We measure that space." },
      { title: "Set the split", body: "Outdoor unit and the matching air handler. R-454B on this version." },
      { title: "Confirm airflow", body: "Ducts, charge, and both modes." },
    ],
    [
      { title: "Top discharge", body: "The fan is on the top of the cabinet." },
      { title: "R-454B", body: "This version of the top-discharge split uses R-454B." },
      { title: "2 to 5 ton", body: "Tonnage follows the house." },
      { title: "Inverter", body: "Output modulates with the load." },
    ],
    [
      { title: "Clearance is the feature", body: "Buy this because of where the condenser has to live, not because the name sounds taller." },
    ],
    [
      quoteFaq,
      { question: "When do I need top discharge?", answer: "When a side-discharge condenser would blow into a wall, a walkway, or a screen. If the pad is open, a side-discharge unit is often the simpler piece." },
    ],
  ),
  "top-discharge-heat-pump-r32": story(
    "Top discharge, on R-32",
    "Same cabinet idea as the other top-discharge split, specified for R-32. About 15.2 SEER2, inverter, fan on top.",
    [
      { title: "Confirm the refrigerant", body: "This is the R-32 pair. The air handler has to match." },
      { title: "Check discharge space", body: "Air leaves upward. Overhead clearance is part of the measurement." },
      { title: "Commission the split", body: "Airflow and both modes, on the ducts you have." },
    ],
    [
      { title: "R-32", body: "Specified refrigerant for this version." },
      { title: "15.2 SEER2", body: "The efficiency ACiQ publishes for this top-discharge R-32 split." },
      { title: "2 to 5 ton", body: "Sized to the house." },
      { title: "Top fan", body: "Useful in a tight side yard." },
    ],
    [
      { title: "Not a side-discharge cube", body: "If the pad is open, we will say whether the side-discharge R-32 system is the better fit." },
    ],
    [
      quoteFaq,
      { question: "How is this different from the other top-discharge system?", answer: "Refrigerant. That one is R-454B. This one is R-32, published around 15.2 SEER2. The indoor unit has to match whichever one is ordered." },
    ],
  ),
  "high-efficiency-air-conditioner": story(
    "Cooling, with the furnace you keep",
    "This condenser is air conditioning. Heat stays with the furnace. The coil between them has to be the matching ACiQ coil.",
    [
      { title: "Keep or replace the furnace", body: "A new condenser does not require a new furnace. A failing furnace is a separate fact. We will say which one is true." },
      { title: "Match the coil", body: "R-454B condensers need an R-454B coil. The old coil is not a maybe." },
      { title: "Set the charge", body: "Line length and the coil pick the charge. We do not leave that to a rule of thumb from the truck." },
    ],
    [
      { title: "Cooling only", body: "This outdoor unit does not heat the house." },
      { title: "R-454B", body: "Current B-model condensers use R-454B." },
      { title: "1.5 to 5 ton", body: "Including the half-ton sizes in this family." },
      { title: "Needs a coil", body: "The evaporator is part of the match, not an accessory." },
    ],
    [
      { title: "Airflow", body: "The furnace blower has to move what this condenser is built to cool." },
    ],
    [
      { question: "Should I get a heat pump instead?", answer: "If you want the outdoor unit to heat as well as cool, yes. If the furnace is staying and you only need cooling, this is the condenser." },
      quoteFaq,
    ],
  ),
  "central-air-conditioners": story(
    "The standard condenser",
    "These are ACiQ's conventional central air conditioners. R4A5S, the single-stage 14.3 SEER2 model, is the plain example. The series list is the family, not a pile of different houses.",
    [
      { title: "Name the series", body: "Single stage or two stage, and whether it needs a communicating control." },
      { title: "Match the indoor coil", body: "The condenser, the coil, and the blower are one system." },
      { title: "Set it on the pad", body: "Or the roof. Level, clear, and wired to a breaker that fits." },
    ],
    [
      { title: "14.3 SEER2 and up", body: "R4A5S is the 14.3 SEER2 single-stage example. Higher series exist in the same list." },
      { title: "Cooling only", body: "Heat is the furnace, unless you meant a heat pump." },
      { title: "Ducted", body: "This uses the house's ducts." },
      { title: "How Much? matches it", body: "Tonnage is not picked from the old unit's sticker alone." },
    ],
    [
      { title: "Not the inverter line", body: "The high-efficiency inverter condensers are a different ACiQ family. We will say which job is which." },
    ],
    [
      quoteFaq,
      { question: "What do the model letters mean?", answer: "They are the series: single stage, two stage, communicating. The quote names the series. The tonnage is chosen for your house." },
    ],
  ),
  "central-heat-pumps": story(
    "A standard heat pump on the ducts",
    "These are the conventional ACiQ heat pumps, including H4H7T, the 17 SEER2 two-stage communicating condenser. They heat and cool through the ducts.",
    [
      { title: "Decide the series", body: "Single stage, two stage, or communicating. The control has to match." },
      { title: "Match the indoor unit", body: "Air handler or coil and furnace. Communicating outdoor units want a communicating indoor control." },
      { title: "Run heat and cool", body: "Both modes, after the charge and the airflow are right." },
    ],
    [
      { title: "Heats and cools", body: "One outdoor unit does both, through the ducts." },
      { title: "H4H7T", body: "The two-stage communicating example, published at 17 SEER2." },
      { title: "Not -22 F equipment", body: "Deep cold is the Extreme ducted line. We will not pretend a standard heat pump is that." },
      { title: "Ducts first", body: "The outdoor unit cannot fix a system that has no air at the far registers." },
    ],
    [
      { title: "Backup heat", body: "Some houses keep strips or a furnace. We say when that is required." },
    ],
    [
      quoteFaq,
      { question: "Is this the Extreme heat pump?", answer: "No. Extreme is the separate high-efficiency cold-climate family. This page is the standard central heat pump line." },
    ],
  ),
  "select-80-furnace": story(
    "Eighty percent, single stage",
    "Select 80 is the ACiQ gas furnace for a metal vent and a straightforward replacement. Single stage. The input still has to match the house.",
    [
      { title: "Read the vent", body: "An 80% furnace uses a metal flue. We do not adapt it onto PVC and call it done." },
      { title: "Size the input", body: "BTU and airflow, against the house and the coil it has to serve." },
      { title: "Set the blower", body: "Cooling only works if this furnace can move the condenser's air." },
    ],
    [
      { title: "80% AFUE", body: "That is the efficiency. It is not a condensing furnace." },
      { title: "Single stage", body: "One firing rate. Simple, and loud compared with two stage." },
      { title: "Gas", body: "It burns gas. It is not a heat pump." },
      { title: "Closet fit", body: "The cabinet has to land in the closet you have, with the return it needs." },
    ],
    [
      { title: "Pair it", body: "Most of these go in with a coil and a condenser. The three pieces are matched." },
    ],
    [
      { question: "Should I buy the 96% instead?", answer: "If the vent and the drain can be built for a condensing furnace, and the fuel savings matter in your house, yes. If the metal vent is staying, the 80% is the honest furnace." },
      quoteFaq,
    ],
  ),
  "select-96-furnace": story(
    "Ninety-six percent, two stage",
    "Select 96 condenses. It needs PVC venting and a drain. Two stages let it run quieter on mild days.",
    [
      { title: "Build the vent", body: "PVC intake and exhaust, terminated where the code and the windows allow." },
      { title: "Drain the condensate", body: "The furnace makes water. The drain has to be trapped and able to leave the closet." },
      { title: "Match the cooling", body: "The blower speed has to serve the coil and the condenser." },
    ],
    [
      { title: "96% AFUE", body: "Condensing efficiency." },
      { title: "Two stage", body: "Low fire for mild weather, high fire when the house needs it." },
      { title: "Not 80%", body: "You cannot set this on the old metal flue." },
      { title: "How Much? pipes it", body: "Vent, drain, gas, and electrical are the install, not add-ons." },
    ],
    [
      { title: "The closet", body: "Condensate and vent pipe need a path out. A tight closet with no route is a different furnace." },
    ],
    [
      quoteFaq,
      { question: "Is two stage worth it?", answer: "In a mild climate the low stage is the comfort. If the house is small and the vent work is the whole cost, we will show you the 80% number beside it." },
    ],
  ),
  "gas-furnaces": story(
    "The rest of the gas line",
    "Beyond the two Select series, ACiQ lists variable-speed, communicating, and modulating gas furnaces from 80% through 97%.",
    [
      { title: "Pick the series", body: "Modulating, two-stage variable, or single stage. The name on the quote is that series." },
      { title: "Match the vent", body: "90% and above condense. 80% does not. The vent follows that fact." },
      { title: "Size the input", body: "BTU and temperature rise, not a tonnage copied off the condenser." },
    ],
    [
      { title: "Up to 97%", body: "G97CMN is the modulating communicating furnace at 97%." },
      { title: "Variable speed", body: "G96VTN and the communicating models move air with a variable blower." },
      { title: "80% still exists", body: "G80CTL and N80MSN stay in the line for metal-vent houses." },
      { title: "One furnace", body: "You do not need every model. You need the one the vent and the ducts can use." },
    ],
    [
      { title: "Communicating", body: "A communicating furnace wants a control that speaks the same language. We confirm that." },
    ],
    [
      { question: "Which model do I actually need?", answer: "The one that fits the vent, the closet, and the cooling coil. Andy names it on the quote after he sees the house. The list is the menu, not a bundle." },
      quoteFaq,
    ],
  ),
  "communicating-air-handlers": story(
    "The indoor half of an inverter system",
    "This air handler is built to run with an ACiQ inverter condenser. It is multi-position. It is not a universal box for whatever outdoor unit is already there.",
    [
      { title: "Match the condenser", body: "Order the pair. A communicating air handler on a non-communicating condenser is the wrong system." },
      { title: "Set the position", body: "Upflow, horizontal, or whatever the closet allows. The drain and the coil follow that choice." },
      { title: "Set airflow", body: "The blower profile has to match the duct static we measured." },
    ],
    [
      { title: "2 to 5 ton", body: "Sized with the outdoor unit." },
      { title: "Communicating", body: "It shares control with the ACiQ condenser." },
      { title: "Multi-position", body: "The cabinet can be oriented to the closet." },
      { title: "ACiQ pair", body: "This is the indoor unit for the high-efficiency heat pumps." },
    ],
    [
      { title: "Filter and return", body: "A starved return makes a good air handler loud. We look at that opening." },
    ],
    [
      quoteFaq,
      { question: "Can I keep my old thermostat?", answer: "Often no. Communicating equipment wants its control. We will tell you before the order if the stat on the wall has to change." },
    ],
  ),
  "air-handlers": story(
    "The standard indoor cabinet",
    "FTM and the other ACiQ air handlers are the conventional indoor units: blower, coil space, and a cabinet that can be set more than one way.",
    [
      { title: "Match the outdoor unit", body: "Refrigerant, tonnage, and metering have to agree." },
      { title: "Fit the closet", body: "Width and orientation are measured. A cabinet that does not fit is not a surprise on install day." },
      { title: "Connect ducts and drain", body: "Supply, return, and a drain that actually leaves." },
    ],
    [
      { title: "Multi-position", body: "FTM is the variable-speed multi-position example." },
      { title: "Several series", body: "FTM, FTMA5, FJM, FHMA5, and FCM are the families on this page." },
      { title: "Not the inverter pair", body: "The communicating handler for the high-efficiency condensers is the other product." },
      { title: "How Much? matches it", body: "The series is chosen with the condenser, not after." },
    ],
    [
      { title: "Coil inside", body: "The evaporator has to be the right refrigerant for the outdoor unit." },
    ],
    [
      quoteFaq,
      { question: "What is the difference between these model codes?", answer: "Blower type and which outdoor units they match. The quote names one. You do not buy the list." },
    ],
  ),
  "evaporator-coils": story(
    "The coil, matched",
    "A new coil is the indoor heat exchanger. It has to match the condenser above it and the furnace or air handler it bolts to.",
    [
      { title: "Measure the cabinet", body: "Width, height, and the furnace opening. A 17.5-inch coil does not fit every closet." },
      { title: "Match the refrigerant", body: "R-454B outdoor units get an R-454B coil." },
      { title: "Set the metering", body: "Piston or TXV, whichever that condenser calls for. We do not leave the wrong one in the box." },
    ],
    [
      { title: "2 to 5 ton", body: "Tonnage follows the outdoor unit." },
      { title: "Cased", body: "These are cased coils, not a bare slab." },
      { title: "Not a system by itself", body: "A coil does not heat or cool without the outdoor unit and the blower." },
      { title: "How Much? says when", body: "If the condenser is also done, we quote both. A coil on a dead outdoor unit is not a repair." },
    ],
    [
      { title: "Drain pan", body: "The pan and the trap are part of putting a coil in. A wet closet is a failed install." },
    ],
    [
      quoteFaq,
      { question: "Can I reuse my old coil?", answer: "Only if the refrigerant, the tonnage, and the metering match the new outdoor unit. Most of the time, with R-454B, they do not." },
    ],
  ),
  "heat-pump-package": story(
    "One cabinet, heat and cool",
    "PHB4 is the 13.4 SEER2 packaged heat pump. The heating and the cooling are in the box on the curb or the pad.",
    [
      { title: "Measure the curb", body: "The duct opening and the footprint have to match. We do not crane a unit that will not land." },
      { title: "Swap the cabinet", body: "Old unit off, new unit on, ducts reconnected, electrical redone to the new load." },
      { title: "Start heat and cool", body: "Both modes, and a look at the supply temperature in the house." },
    ],
    [
      { title: "Packaged heat pump", body: "No separate indoor coil in a closet, unless the house was never a package system." },
      { title: "13.4 SEER2", body: "PHB4 is published at 13.4 SEER2." },
      { title: "PHD4", body: "The other heat pump package series sits on the same quote as a size choice." },
      { title: "Curb or pad", body: "Roof or ground. The connection is measured either way." },
    ],
    [
      { title: "Not a split", body: "Buying this does not give you an air handler in the hallway. The ducts connect to the cabinet." },
    ],
    [
      quoteFaq,
      { question: "What if I want gas heat?", answer: "That is the gas pack. This cabinet is a heat pump." },
    ],
  ),
  "gas-pack": story(
    "Gas heat and cooling in one box",
    "PGB4 is the 13.4 SEER2 gas pack on R-454B. The furnace and the air conditioner share the outdoor cabinet.",
    [
      { title: "Check gas and curb", body: "The gas line, the vent, and the duct opening are measured before the unit is ordered." },
      { title: "Set the cabinet", body: "On the existing curb when the opening allows it." },
      { title: "Fire it and cool it", body: "We run the burners and the compressor. One mode working is not a finished package unit." },
    ],
    [
      { title: "Gas and electric", body: "Heat is gas. Cooling is the compressor in the same box." },
      { title: "13.4 SEER2", body: "PGB4 is published at 13.4 SEER2." },
      { title: "R-454B", body: "The cooling circuit on the current PGB4 uses R-454B." },
      { title: "PGD4", body: "The other gas pack series is the other size choice." },
    ],
    [
      { title: "Roof work", body: "A rooftop swap includes getting the old cabinet down and the new one seated. That is the job." },
    ],
    [
      quoteFaq,
      { question: "Can this become a heat pump later?", answer: "Not by a setting. A heat pump package is a different cabinet. If you want to drop gas now, we quote that unit instead." },
    ],
  ),
  "packaged-air-conditioner": story(
    "Cooling in one cabinet",
    "PAJ4 is the 13.4 SEER2 packaged air conditioner. It cools. Heat, if the house has it in that cabinet, is not this model.",
    [
      { title: "Confirm it is cooling only", body: "If the old unit had gas heat, the replacement is a gas pack, not this." },
      { title: "Match the curb", body: "Footprint and duct opening, measured." },
      { title: "Start the cooling", body: "Supply air in the house, not only a compressor that turns on." },
    ],
    [
      { title: "Air conditioner", body: "Cooling. Not a heat pump and not a gas pack." },
      { title: "13.4 SEER2", body: "PAJ4 is published at 13.4 SEER2." },
      { title: "PAM4", body: "The other packaged air conditioner series." },
      { title: "One cabinet", body: "The house connects ducts to the unit outside." },
    ],
    [
      { title: "Heat strips", body: "Some package air conditioners use electric heat. We say so if that is what the old unit had." },
    ],
    [
      quoteFaq,
      { question: "My old unit heats with gas. Is this it?", answer: "No. Gas heat in the outdoor cabinet is the gas pack." },
    ],
  ),
  "inverter-packaged-heat-pump": story(
    "A package unit that ramps",
    "The inverter packaged heat pump is the one-cabinet system with a variable compressor. It still has to fit the curb.",
    [
      { title: "Measure the opening", body: "Inverter does not change the sheet metal. The curb and the ducts decide if it fits." },
      { title: "Set the cabinet", body: "Crane or pad, then ducts, electrical, and condensate." },
      { title: "Prove both modes", body: "Heat and cool, with the compressor modulating instead of short-cycling." },
    ],
    [
      { title: "Inverter", body: "The compressor changes speed. A single-stage package unit does not." },
      { title: "Heat pump", body: "The cabinet heats and cools. It is not a gas pack." },
      { title: "One box", body: "No separate air handler in a closet." },
      { title: "How Much? sizes it", body: "Tonnage is from the house and the ducts, not from the photo." },
    ],
    [
      { title: "Electrical", body: "Variable equipment still has a minimum circuit and a breaker. We read the panel." },
    ],
    [
      quoteFaq,
      { question: "How is this different from PHB4?", answer: "PHB4 is the standard packaged heat pump at 13.4 SEER2. This one is the inverter package, so the compressor ramps. The curb still has to fit either one." },
    ],
  ),
  "programmable-thermostat": story(
    "A schedule on the wall",
    "The ACiQ programmable thermostat is the wall control with a schedule. It is for equipment that can use it. It is not a heating system.",
    [
      { title: "Confirm the equipment", body: "The stat has to match the system it is switching. We check before it is ordered." },
      { title: "Pull the old stat", body: "Wire for wire, labeled. A wrong guess on a heat pump wire is an expensive afternoon." },
      { title: "Set the schedule", body: "Wake, leave, home, sleep. Or we leave that with you if you want to." },
    ],
    [
      { title: "Programmable", body: "The schedule is in the stat." },
      { title: "ACiQ", body: "It is their wall control, not a universal hobby stat." },
      { title: "Not the system", body: "A thermostat does not add capacity the equipment does not have." },
      { title: "How Much? wires it", body: "With a new system, or on a replacement when the old stat is the problem." },
    ],
    [
      { title: "Heat pump wires", body: "Reversing valve and auxiliary heat have to land on the right terminals." },
    ],
    [
      { question: "Will this run any furnace?", answer: "No. It has to be compatible with the equipment. Andy confirms that on the quote." },
      quoteFaq,
    ],
  ),
  "smart-thermostat": story(
    "The ACiQ smart stat",
    "Remote control and a schedule, for an ACiQ system that can talk to this thermostat. The stat on the wall still has to be wired correctly.",
    [
      { title: "Check compatibility", body: "Not every air handler speaks to a smart stat. We confirm the model." },
      { title: "Wire it", body: "A common wire is usually required. If the wall does not have one, that is part of the job, not a surprise." },
      { title: "Connect the app", body: "The account and the schedule get set while we are there if you want that." },
    ],
    [
      { title: "Smart", body: "App and schedule, on compatible equipment." },
      { title: "ACiQ", body: "Their stat, for their systems that support it." },
      { title: "Needs power", body: "A smart stat that reboots all night is usually a missing common wire." },
      { title: "How Much? sets it", body: "Wiring and the first connection." },
    ],
    [
      { title: "Not a fix for ducts", body: "A new stat will not put air in a room that has no airflow." },
    ],
    [
      { question: "Can I use this on my old system?", answer: "Only if that system is compatible. If it is not, we will say so and quote the programmable stat or leave the one you have." },
      quoteFaq,
    ],
  ),
  "wired-mini-split-thermostat": story(
    "A wall control for the mini-split",
    "The wired ACiQ mini-split thermostat replaces the handheld remote when you want the control on the wall. It wires to the indoor unit.",
    [
      { title: "Match the head", body: "The indoor model has to accept this stat. Cassettes often do. We check the model number." },
      { title: "Run the wire", body: "From the stat location to the indoor unit. A surface raceway or a fishing job, said in advance." },
      { title: "Set the modes", body: "Heat, cool, and the schedule the unit allows." },
    ],
    [
      { title: "Wired", body: "It is not a battery remote." },
      { title: "Mini-split only", body: "This does not control a central furnace." },
      { title: "Wall mounted", body: "The control stays put. Remotes get lost." },
      { title: "How Much? confirms it", body: "The indoor unit model decides if this stat is the right part." },
    ],
    [
      { title: "Optional on many heads", body: "The remote still works on units that include one. This is the wall alternative." },
    ],
    [
      { question: "Does every ACiQ head take this?", answer: "No. It is for compatible indoor units. We match the model before it is ordered." },
      quoteFaq,
    ],
  ),
};

export function getProductStory(slug: string): ProductStory {
  const found = productStories[slug];
  if (!found) {
    throw new Error(`Missing product story for ${slug}`);
  }
  return found;
}
