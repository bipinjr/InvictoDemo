// Used by the AI studio page to build the FLUX Kontext edit prompt. Ids are the allowlist.
const img = (id: string) => `https://images.unsplash.com/photo-${id}?w=900&q=80&auto=format&fit=crop`;

export const rooms = [
  { id: "living", label: "Living room", prompt: "living room" },
  { id: "bedroom", label: "Bedroom", prompt: "bedroom" },
  { id: "kitchen", label: "Kitchen", prompt: "modular kitchen" },
  { id: "dining", label: "Dining", prompt: "dining room" },
  { id: "bathroom", label: "Bathroom", prompt: "bathroom" },
  { id: "wall", label: "Empty wall", prompt: "feature wall" },
  { id: "office", label: "Home office", prompt: "home office" },
  { id: "garage", label: "Garage", prompt: "garage converted into a finished room" },
] as const;

// How it should feel. Each mood also picks the 4 styles we preview.
export const moods = [
  { id: "cozy", label: "Cozy and warm", hint: "Warm wood, soft light, layered fabrics", p: "cozy and warm, soft layered warm lighting, textured fabrics", styles: ["indian", "japandi", "scandi", "luxe"] },
  { id: "airy", label: "Light and airy", hint: "Bright, open, lots of white and daylight", p: "light, bright and airy, pale colours, maximum daylight", styles: ["scandi", "japandi", "modern", "indian"] },
  { id: "bold", label: "Bold and premium", hint: "Rich materials, marble, brass, statement pieces", p: "bold and premium, rich materials, statement lighting", styles: ["luxe", "industrial", "indian", "modern"] },
  { id: "minimal", label: "Clean and minimal", hint: "Clutter-free, handleless, hidden storage", p: "clean and minimal, clutter-free, hidden storage", styles: ["modern", "japandi", "scandi", "industrial"] },
] as const;

type Opt = { id: string; label: string; p: string };
type Q = { id: string; label: string; multi?: boolean; options: Opt[] };
const o = (id: string, label: string, p: string): Opt => ({ id, label, p });

// Questions shown after the room type is picked. Single-choice questions default to their first option.
export const questions: Record<string, Q[]> = {
  living: [
    { id: "seating", label: "Seating", options: [o("l", "L-shaped sofa", "large L-shaped sofa"), o("3", "Sofa and armchairs", "three-seater sofa with two accent armchairs"), o("floor", "Low floor seating", "low floor seating with cushions")] },
    { id: "tv", label: "TV wall", options: [o("fluted", "Fluted panel", "fluted wood TV wall panel"), o("storage", "TV with storage", "TV unit with closed storage and display shelves"), o("none", "No TV", "no television, art wall instead")] },
    { id: "light", label: "Lighting", options: [o("cove", "Cove ceiling", "false ceiling with warm cove lighting"), o("pendant", "Statement pendant", "statement pendant light"), o("lamps", "Floor lamps", "warm floor lamps")] },
    { id: "extras", label: "Add", multi: true, options: [o("rug", "Rug", "large textured rug"), o("plants", "Plants", "indoor plants"), o("books", "Bookshelf", "built-in bookshelf"), o("pooja", "Pooja corner", "small wooden pooja unit")] },
  ],
  bedroom: [
    { id: "bed", label: "Bed", options: [o("king", "King", "king size bed"), o("queen", "Queen", "queen size bed"), o("kids", "Single / kids", "single bed for a child with playful details")] },
    { id: "wardrobe", label: "Wardrobe", options: [o("sliding", "Sliding", "full-height sliding wardrobe with loft"), o("hinged", "Hinged", "full-height hinged wardrobe"), o("walkin", "Walk-in", "open walk-in wardrobe"), o("none", "None", "no wardrobe")] },
    { id: "headboard", label: "Headboard", options: [o("uph", "Upholstered", "tall upholstered headboard"), o("wood", "Wood panel", "wood panelled headboard wall"), o("simple", "Simple", "simple low headboard")] },
    { id: "extras", label: "Add", multi: true, options: [o("study", "Study desk", "compact study desk"), o("dresser", "Dressing unit", "dressing unit with mirror"), o("tv", "TV unit", "wall mounted TV unit"), o("chair", "Reading chair", "reading chair with floor lamp")] },
  ],
  kitchen: [
    { id: "layout", label: "Layout", options: [o("l", "L-shaped", "L-shaped kitchen layout"), o("u", "U-shaped", "U-shaped kitchen layout"), o("parallel", "Parallel", "parallel galley kitchen layout"), o("island", "Island", "kitchen with central island"), o("straight", "Straight", "single-wall straight kitchen")] },
    { id: "finish", label: "Cabinet finish", options: [o("matte", "Matte laminate", "matte laminate cabinets"), o("gloss", "Glossy acrylic", "high-gloss acrylic cabinets"), o("wood", "Wood grain", "wood grain cabinets"), o("pu", "PU paint", "smooth PU painted cabinets")] },
    { id: "counter", label: "Countertop", options: [o("granite", "Granite", "black granite countertop"), o("quartz", "Quartz", "white quartz countertop"), o("marble", "Marble look", "marble look countertop")] },
    { id: "extras", label: "Add", multi: true, options: [o("pantry", "Tall pantry", "tall pantry unit"), o("breakfast", "Breakfast counter", "breakfast counter with stools"), o("shelves", "Open shelves", "open wall shelves"), o("chimney", "Chimney", "modern chimney hood"), o("glass", "Glass shutters", "glass fronted upper cabinets")] },
  ],
  dining: [
    { id: "size", label: "Table", options: [o("4", "4-seater", "four-seater dining table"), o("6", "6-seater", "six-seater dining table"), o("8", "8-seater", "eight-seater dining table")] },
    { id: "top", label: "Table top", options: [o("wood", "Wood", "solid wood table top"), o("marble", "Marble", "marble table top"), o("glass", "Glass", "glass table top")] },
    { id: "extras", label: "Add", multi: true, options: [o("crockery", "Crockery unit", "crockery unit with glass shutters"), o("pendant", "Pendant light", "pendant lights above the table"), o("bench", "Bench seating", "bench seating on one side"), o("bar", "Bar cabinet", "bar cabinet")] },
  ],
  wall: [
    { id: "use", label: "Use the wall for", options: [o("tv", "TV wall", "TV wall"), o("storage", "Storage", "floor to ceiling storage wall"), o("art", "Art / gallery", "gallery wall with framed art"), o("pooja", "Pooja unit", "pooja unit with jaali doors")] },
    { id: "finish", label: "Finish", options: [o("fluted", "Fluted wood", "fluted wood panelling"), o("wallpaper", "Wallpaper", "textured designer wallpaper"), o("paint", "Textured paint", "lime-wash textured paint"), o("stone", "Stone cladding", "natural stone cladding")] },
    { id: "extras", label: "Add", multi: true, options: [o("shelves", "Floating shelves", "floating shelves"), o("lights", "Hidden lights", "concealed LED strip lighting")] },
  ],
  office: [
    { id: "desk", label: "Desk", options: [o("single", "Single desk", "single work desk"), o("l", "L-shaped desk", "L-shaped desk"), o("wall", "Wall-mounted", "wall-mounted floating desk")] },
    { id: "storage", label: "Storage", options: [o("open", "Open shelves", "open shelving"), o("closed", "Closed cabinets", "closed storage cabinets"), o("both", "Both", "mix of open shelves and closed cabinets")] },
    { id: "extras", label: "Add", multi: true, options: [o("chair", "Ergonomic chair", "ergonomic office chair"), o("acoustic", "Acoustic panels", "acoustic felt wall panels"), o("backdrop", "Video-call backdrop", "styled shelf backdrop behind the desk"), o("plants", "Plants", "indoor plants")] },
  ],
  bathroom: [
    { id: "shower", label: "Shower", options: [o("glass", "Glass partition", "walk-in shower with frameless glass partition"), o("tub", "Bathtub", "built-in bathtub"), o("open", "Open wet area", "open wet area with floor drain")] },
    { id: "vanity", label: "Vanity", options: [o("wall", "Wall-hung vanity", "wall-hung vanity with storage below"), o("counter", "Stone counter", "stone vanity counter with vessel basin"), o("compact", "Compact basin", "compact basin with mirror cabinet")] },
    { id: "tiles", label: "Tiles", options: [o("large", "Large matte tiles", "large format matte wall tiles"), o("subway", "Subway tiles", "glossy subway tiles"), o("stone", "Stone look", "natural stone look tiles")] },
    { id: "extras", label: "Add", multi: true, options: [o("niche", "Shower niche", "lit shower niche"), o("mirror", "Backlit mirror", "backlit mirror"), o("plants", "Plants", "small plants")] },
  ],
  garage: [
    { id: "into", label: "Turn it into", options: [o("gym", "Home gym", "home gym with rubber flooring and mirror wall"), o("office", "Home office", "home office"), o("guest", "Guest room", "guest bedroom"), o("play", "Kids' play room", "kids play room"), o("storage", "Tidy garage", "organised garage with wall storage, car space kept")] },
    { id: "floor", label: "Floor", options: [o("epoxy", "Epoxy", "polished epoxy floor"), o("wood", "Wood laminate", "wooden laminate floor"), o("tile", "Tiles", "large format tiles")] },
    { id: "extras", label: "Add", multi: true, options: [o("wall", "Wall storage", "pegboard wall storage"), o("lights", "Ceiling lights", "bright linear ceiling lights"), o("cycle", "Cycle rack", "wall mounted bicycle rack")] },
  ],
};

export type Answers = Record<string, string[]>;

// Default answers for a room: first option of each single-choice question.
export const defaultAnswers = (roomId: string): Answers =>
  Object.fromEntries((questions[roomId] ?? []).filter((q) => !q.multi).map((q) => [q.id, [q.options[0].id]]));

// Only known question/option ids become prompt text; anything else is dropped.
function answersToPrompt(roomId: string, answers: unknown) {
  if (!answers || typeof answers !== "object") return [];
  const a = answers as Record<string, unknown>;
  return (questions[roomId] ?? []).flatMap((q) => {
    const picked = Array.isArray(a[q.id]) ? (a[q.id] as unknown[]) : [];
    return q.options.filter((op) => picked.includes(op.id)).slice(0, q.multi ? q.options.length : 1).map((op) => op.p);
  });
}

export const styles = [
  { id: "modern", label: "Modern minimal", prompt: "modern minimalist, clean lines, matte white and warm grey, handleless cabinets, cove lighting", colors: ["#F4F4F2", "#9C9A94", "#2D2D2B"], sample: img("1745429523635-ad375f836bf2") },
  { id: "japandi", label: "Japandi", prompt: "japandi, light oak, linen, low furniture, paper lamps, muted sage and sand tones", colors: ["#E8E1D5", "#B59B7A", "#6F7F6A"], sample: img("1745429523617-0d837856ca35") },
  { id: "scandi", label: "Scandinavian", prompt: "scandinavian, white walls, ash wood, wool textiles, soft daylight, plants", colors: ["#FAFAF8", "#D8C8B0", "#7D8C93"], sample: img("1771328756051-dff10c3feaab") },
  { id: "indian", label: "Indian contemporary", prompt: "indian contemporary, teak wood, cane and brass accents, handloom textiles, jaali screen, warm earthy tones", colors: ["#E9D8BD", "#8A5A2B", "#2F4A3A"], sample: img("1787390629829-abb32b3025c5") },
  { id: "luxe", label: "Luxury", prompt: "luxury, marble, fluted wood panels, brass trims, velvet upholstery, layered warm lighting", colors: ["#EFE9E1", "#B8975A", "#2A2522"], sample: img("1745301558339-44eb3217d5da") },
  { id: "industrial", label: "Industrial", prompt: "industrial loft, exposed concrete, black metal, reclaimed wood, warm pendant lights", colors: ["#B9B6B0", "#5B4A3B", "#1F1F1F"], sample: img("1622372738946-62e02505feb3") },
] as const;

export type RoomId = (typeof rooms)[number]["id"];
export type StyleKey = (typeof styles)[number]["id"];

// FLUX Kontext edits the photo, so the prompt is an instruction and must say what to keep.
export function buildPrompt(roomId: string, styleId: string, notes: string, answers?: unknown, moodId?: string) {
  const room = rooms.find((r) => r.id === roomId);
  const style = styles.find((s) => s.id === styleId);
  if (!room || !style) return null;
  const mood = moods.find((m) => m.id === moodId);
  const parts = [style.prompt, ...answersToPrompt(roomId, answers), mood?.p, notes].filter(Boolean);
  return `Redesign this ${room.prompt} as a ${style.label} interior: ${parts.join(", ")}. Keep the exact same room shape, walls, windows, doors, ceiling height and camera angle. Photorealistic interior photograph taken with a real camera, natural light, not a 3D render, no people, no text.`;
}

// self-check: unknown ids never reach the prompt
if (process.env.NODE_ENV !== "production") {
  const t = buildPrompt("kitchen", "modern", "", { layout: ["island", "evil"], extras: ["pantry"], hack: ["x"] }, "cozy")!;
  console.assert(t.includes("central island") && t.includes("tall pantry") && !t.includes("evil"), "buildPrompt answers");
}
