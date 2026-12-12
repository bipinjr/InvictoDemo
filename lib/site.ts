// Content for the redesign. Facts come from the live site and the audit (invicto-audit.html).
// Demo build: phone, email, street address, social links and founder name are dummy values, not the client's.
// Anything marked CONFIRM must be checked with the client before launch (see CONFIRM.md).
// Photos are free Unsplash images used as stand-ins until Invicto's own project photos arrive.
// First frame of a Flow clip, shown until the clip plays (and instead of it with reduced motion).
export const poster = (video: string) => video.replace(/\.mp4$/, ".jpg");
export const img = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const P = {
  luxeLiving: "1745301558339-44eb3217d5da",
  shelfLiving: "1640434037438-c3e8485687c2",
  openKitchen: "1745429523615-2a82c60bfc02",
  sofaLiving: "1745429523617-0d837856ca35",
  modernKitchen: "1745429523635-ad375f836bf2",
  tvWall: "1745429523637-60f5986cc1db",
  brightLiving: "1771328756051-dff10c3feaab",
  warmLiving: "1787390629829-abb32b3025c5",
  frameWall: "1787784492234-9063b22e2312",
  emptyRoom: "1630699376106-d550afb865bd",
  emptyRoom2: "1630699376059-b781970715b1",
  blueKitchen: "1600489000022-c2086d79f9d4",
  darkKitchen: "1622372738946-62e02505feb3",
  islandKitchen: "1632583824020-937ae9564495",
  barKitchen: "1759147960461-b74a7e9a75d4",
  woodKitchen: "1788217158679-5f7a52049ecc",
  // Matched pair: same room and window, empty then staged.
  pairBefore: "1630699376059-b781970715b1",
  pairAfter: "1630699375019-c334927264df",
  indianBedroom: "1782332316583-13dc8b446459",
  fanBedroom: "1779277301060-ca36c5afead5",
  greyBedroom: "1631889993877-71e193bf79b8",
  woodDoors: "1558997519-83ea9252edf8",
  storageUnit: "1631048834949-85e003d913c9",
  openOffice: "1497366811353-6870744d04b2",
  deskOffice: "1587702068694-a909ef4aa346",
  oak: "1564512533667-015a90133f04",
  pine: "1571205086863-9d186c5cb8fb",
  smoked: "1582055193464-943584223be1",
  teak: "1611600700192-d87eaeed4f81",
  walnut: "1620671716215-b2c6609996fe",
  ash: "1621295693450-080546d2ec8e",
};

// Room-by-room chapters. Each has its own scroll reveal and an optional Flow clip in public/videos/.
export const chapters = {
  kitchen: { id: "ch-kitchen", title: "Kitchens that open like a good drawer", text: "Soft-close drawers, tall pantry pull-outs and corner carousels, planned around the way you cook.", points: ["L, U, parallel and island layouts", "Acrylic, laminate or PU finishes", "Installed in 4 weeks"], type: "Modular kitchen", img: P.islandKitchen, video: "/videos/kitchen.mp4" },
  living: { id: "ch-living", title: "Scroll to furnish this empty room", text: "Same room, same window. Furniture, lighting and decor planned together, so the handover looks like the 3D.", points: ["Furniture made to size", "Lighting and decor planned together", "Ready to move in on handover"], type: "Full home", before: P.pairBefore, img: P.pairAfter },
  bedroom: { id: "ch-bedroom", title: "Bedrooms behind the wardrobe doors", text: "Wardrobes with lofts, sliding or hinged shutters, and a calm bedroom around them.", points: ["Sliding and hinged wardrobes", "Headboards and side tables", "Loft storage to the ceiling"], type: "Bedroom and wardrobes", img: P.indianBedroom, door: P.woodDoors, video: "/videos/bedroom.mp4" },
  tour: { id: "ch-home", title: "One home, every room", text: "Full home interiors with one design language from the door to the balcony.", rooms: [
    { name: "Walkthrough", img: P.luxeLiving, video: "/videos/fullhome.mp4" }, { name: "Kitchen", img: P.woodKitchen }, { name: "Dining", img: P.openKitchen },
    { name: "Master bedroom", img: P.fanBedroom }, { name: "Kids' room", img: P.greyBedroom }, { name: "Feature wall", img: P.frameWall },
  ], type: "Full home" },
  office: { id: "ch-office", title: "Offices your team wants to come back to", text: "Reception, workstations, cabins and meeting rooms that look like your brand.", points: ["Workstations and cabins", "Acoustic panels", "Built over weekends to avoid downtime"], type: "Office", img: P.openOffice, video: "/videos/office.mp4" },
  furniture: { id: "ch-furniture", title: "Pick the wood. We build the piece.", text: "Every custom piece starts with the material. Choose a finish and we build it to your exact size in our Ullal unit.", type: "Custom furniture", img: P.storageUnit, swatches: [
    { name: "Natural oak", img: P.oak }, { name: "Pine", img: P.pine }, { name: "Teak", img: P.teak },
    { name: "Walnut", img: P.walnut }, { name: "Smoked oak", img: P.smoked }, { name: "Ash", img: P.ash },
  ] },
};

export const site = {
  name: "Invicto Design Studio",
  phones: [
    { display: "+91 90000 00001", tel: "+919000000001", wa: "919000000001" },
    { display: "+91 90000 00002", tel: "+919000000002", wa: "919000000002" },
  ],
  email: "hello@example.com",
  replyPromise: "We reply within one working day", // CONFIRM: audit suggests "2 hours" only if true
  address: "#12, 4th Cross, Sample Layout, Ullal, Bengaluru 560110",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Ullal+Bengaluru+560110",
  social: { instagram: "https://www.instagram.com/", facebook: "https://www.facebook.com/" },
  founder: { name: "Arjun Rao", initials: "AR", role: "Founder and lead designer" },

  heroSlides: [
    { tab: "Homes", title: "Homes designed before they're built", text: "See every room in 3D first. Then we make it in our own unit and install it in 45 days.", cta: "Book a free home visit", href: "#visit", img: P.luxeLiving, video: "/videos/hero.mp4" },
    { tab: "Kitchens", title: "Kitchens built around how you cook", text: "Soft-close drawers, tall pantries and corner carousels, planned for your layout and your habits.", cta: "Plan my kitchen", type: "Modular kitchen", img: P.islandKitchen, video: "/videos/kitchen.mp4" },
    { tab: "AI studio", title: "See your own room redesigned, free", text: "Upload a photo, answer a few questions and get four designs in about a minute.", cta: "Open AI room studio", href: "/studio", img: P.warmLiving, video: "/videos/studio.mp4" },
  ],

  rotating: ["your budget", "your timeline", "your taste", "your home"],

  range: [
    { title: "Modular kitchens", text: "L, U, parallel and island layouts. Soft-close hardware, easy-clean finishes.", type: "Modular kitchen", img: P.woodKitchen },
    { title: "Living rooms and TV walls", text: "TV units, panelling, seating and lighting planned as one wall.", type: "Living room", img: P.tvWall, video: "/videos/living.mp4" },
    { title: "Full home interiors", text: "Every room in one design language, one team and one quote.", type: "Full home", img: P.luxeLiving, video: "/videos/apartment.mp4" },
    { title: "Custom furniture", text: "Beds, wardrobes and storage built to your exact size in our Ullal unit.", type: "Custom furniture", img: P.storageUnit, video: "/videos/furniture.mp4" },
  ],

  // CONFIRM: sample starting prices for the demo only.
  packages: [
    { name: "1BHK", from: "₹2.5 lakh", includes: ["Modular kitchen", "1 wardrobe", "TV unit"] },
    { name: "2BHK", from: "₹4.5 lakh", includes: ["Modular kitchen", "2 wardrobes", "TV unit", "Crockery unit"] },
    { name: "3BHK", from: "₹6.5 lakh", includes: ["Modular kitchen", "3 wardrobes", "TV unit", "Crockery and shoe units"] },
    { name: "Villa", from: "₹12 lakh", includes: ["Everything in 3BHK", "False ceiling and lighting", "Pooja unit", "Study"] },
  ],

  // CONFIRM: day ranges proposed from the 45-day promise.
  timeline: [
    { days: "Day 1–3", title: "Home visit", text: "We measure, listen and agree a budget." },
    { days: "Day 4–10", title: "Design and 3D", text: "Layouts, materials and a 3D walkthrough." },
    { days: "Day 11–14", title: "Quote and sign-off", text: "An itemised quote and a fixed handover date." },
    { days: "Day 15–38", title: "Production", text: "Made in our Ullal unit with branded ply and hardware." },
    { days: "Day 39–45", title: "Installation", text: "Fitted, cleaned and handed over." },
  ],

  // One warranty table replaces the three conflicting figures on the live site. CONFIRM terms.
  warranty: [
    { item: "Cabinets, wardrobes and carcass", cover: "10-year replacement", note: "Against manufacturing defects" },
    { item: "Hinges, channels and fittings", cover: "1-year free service", note: "Includes adjustment visits" },
    { item: "Ply and laminates", cover: "Up to 25 years", note: "Ply maker's warranty; brand named in your quote" }, // CONFIRM ply brand + years,
  ],

  // CONFIRM: real project details. Koramangala included so the Priya review links to a project.
  projects: [
    { title: "3BHK apartment", area: "Koramangala", size: "1,450 sq ft", days: "44 days", scope: "Full home", img: P.warmLiving, video: "/videos/living2.mp4" },
    { title: "Island kitchen", area: "Whitefield", size: "180 sq ft", days: "28 days", scope: "Kitchen", img: P.barKitchen },
    { title: "Duplex living room", area: "Indiranagar", size: "620 sq ft", days: "35 days", scope: "Living and dining", img: P.openKitchen },
  ],

  // Wording from the live site's reviews, unchanged in meaning. CONFIRM: real, permitted reviews and full names.
  testimonials: [
    { quote: "Invicto completely transformed our home. The design, execution and quality far exceeded our expectations.", name: "Priya", project: "3BHK, Koramangala" },
    { quote: "Their 3D visualisations helped me see exactly what I was getting. The final result was even better than I imagined.", name: "Rahul", project: "Full home, Indiranagar" },
    { quote: "The modular kitchen is a dream to cook in. Clever storage, beautiful finishes, and delivered on time.", name: "Anita Reddy", project: "Kitchen, Whitefield" },
    { quote: "The transparency in pricing is what drew us in. No hidden costs, and an incredibly smooth process.", name: "Deepa Krishnan", project: "4BHK villa, Sarjapur" },
    { quote: "Our office now feels premium and motivating. Clients are always impressed when they visit.", name: "Vikram Nair", project: "Office, MG Road" },
  ],

  areas: ["Indiranagar", "Koramangala", "Whitefield", "HSR Layout", "Sarjapur Road", "Electronic City", "JP Nagar", "Jayanagar", "Bannerghatta Road", "Hebbal", "Yelahanka", "Malleswaram", "RR Nagar", "Kengeri", "Ullal"],

  faqs: [
    { q: "How much do home interiors cost in Bangalore?", a: "Most 2BHK homes with a kitchen, wardrobes and a TV unit fall between ₹4.5 and ₹8 lakh, depending on materials and finishes. You get an itemised quote within 48 hours of your home visit." },
    { q: "How long does it take?", a: "45 days from design sign-off to handover. The date is written into your quote." },
    { q: "Is the home visit really free?", a: "Yes. A designer visits, measures and talks through ideas with no obligation." },
    { q: "Which areas do you cover?", a: "All of Bengaluru, from Yelahanka to Electronic City. Our studio and workshop are in Ullal." },
    { q: "What warranty do I get?", a: "A 10-year replacement guarantee on cabinets and wardrobes, 1 year of free hardware service, and the manufacturer's warranty on ply and laminates." },
    { q: "Can I see my room before work starts?", a: "Yes. Try our AI room studio for a quick idea, then get a full 3D walkthrough from our designers before you sign off." },
  ],

  budgets: ["Under ₹5 lakh", "₹5–10 lakh", "₹10–20 lakh", "₹20–40 lakh", "₹40 lakh+"],
  projectTypes: ["Full home", "Modular kitchen", "Living room", "Bedroom and wardrobes", "Office", "Custom furniture"],
};

export type StyleId = "a" | "b" | "c";
export const styleDirections: Record<StyleId, { name: string; mood: string; swatches: string[]; font: string }> = {
  a: { name: "Emerald and Gold", mood: "The logo's emerald and gold on clean white: emerald for actions, gold for highlights. Fresh, modern, product-first.", swatches: ["#FFFFFF", "#F1F5F2", "#1C7A4C", "#F0B430"], font: "Manrope and Inter" },
  b: { name: "Material", mood: "Stone, oak and serif headings, like a sample board in a studio.", swatches: ["#ECEAE6", "#FFFFFF", "#26231F", "#8A5C2F"], font: "Instrument Serif + Hanken Grotesk" },
  c: { name: "Night Gallery", mood: "Dark and cinematic, so photos and video glow.", swatches: ["#14181D", "#1D2329", "#EDE6DA", "#C8A15A"], font: "Bricolage Grotesque" },
};
export const toStyle = (s?: string): StyleId => (s === "b" || s === "c" ? s : "a");
export const withStyle = (path: string, style: StyleId) => {
  if (style === "a") return path;
  const [base, hash] = path.split("#");
  return `${base}${base.includes("?") ? "&" : "?"}style=${style}${hash ? `#${hash}` : ""}`;
};
