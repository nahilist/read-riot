import { BookOpen, Heart, MoonStar, Orbit, Search, Sparkles, WandSparkles } from "lucide-react";

export type Book = {
  id: number;
  slug: string;
  title: string;
  author: string;
  month: string;
  hook: string;
  synopsis: string;
  excerpt: string[];
  genres: string[];
  atAGlance: string[];
  testimonials: { quote: string; source: string }[];
  contentWarnings: string;
  palette: string;
  accent: string;
  motif: string;
  image: string;
  cardBg: string;
  cardText: string;
  coverTextColor: string;
  badge?: string;
  badgeBg?: string;
  badgeText?: string;
  rating: string;
  isExclusive?: boolean;
};

export const genreColors: Record<string, { bg: string; text: string; emoji: string }> = {
  Romance: { bg: "#ff008c", text: "#ffffff", emoji: "💘" },
  Fantasy: { bg: "#9982de", text: "#ffffff", emoji: "✨" },
  Thriller: { bg: "#3b308f", text: "#ffffff", emoji: "🔪" },
  Horror: { bg: "#111111", text: "#ffffff", emoji: "🕯️" },
  "Sci-fi": { bg: "#1ce8ed", text: "#111111", emoji: "🪐" },
  "Literary Fiction": { bg: "#670a2e", text: "#ffffff", emoji: "🎭" },
  Mystery: { bg: "#1639c9", text: "#ffffff", emoji: "🔍" },
  Poetry: { bg: "#fd48f2", text: "#111111", emoji: "☁️" },
  Memoir: { bg: "#f9a220", text: "#111111", emoji: "📮" },
  Historical: { bg: "#d97706", text: "#ffffff", emoji: "🕰️" },
  "Magical Realism": { bg: "#7c3aed", text: "#ffffff", emoji: "🍊" },
  Satire: { bg: "#ef4444", text: "#ffffff", emoji: "☎️" },
};

export const books: Book[] = [
  {
    id: 1,
    slug: "the-sea-between-stars",
    title: "The Sea Between Stars",
    author: "Mara Venn",
    month: "May 2026",
    hook: "A cartographer charts a sea that only appears after midnight.",
    synopsis:
      "When an impossible ocean floods the sleeping city, mapmaker Iona Vale must follow its constellations to find her missing sister—and decide which version of home she wants to save.",
    excerpt: [
      "At twelve minutes past midnight, the cobblestones on Lantern Row softened into salt water.",
      "Iona knelt beside the brass compass pinned to her coat. Every needle pointed straight down—not toward magnetic north, but toward the drowned bell tower humming beneath the tide.",
    ],
    genres: ["Fantasy", "Literary Fiction"],
    atAGlance: [
      "✦ Monthly Club Pick",
      "📖 Hardcover Edition",
      "🧭 Mythic Cartography",
      "🔖 Custom Bookmark Included",
    ],
    testimonials: [
      { quote: "Lush, aching, and impossible to put down after chapter two.", source: "Reader Circle Pick" },
      { quote: "A midnight fairy tale built for anyone who misses their sister.", source: "Page & Compass" },
      { quote: "The worldbuilding shimmers on every single page.", source: "Sunday Shelf Review" },
    ],
    contentWarnings: "Themes of sibling estrangement, grief, and perilous maritime storms.",
    palette: "#1639c9",
    accent: "#ffd53d",
    motif: "✦",
    image: "/images/book-1.jpg",
    cardBg: "#1639c9",
    cardText: "#ffffff",
    coverTextColor: "#ffe992",
    badge: "MONTHLY PICK",
    badgeBg: "#ffd24a",
    badgeText: "#111111",
    rating: "4.8",
    isExclusive: true,
  },
  {
    id: 2,
    slug: "notes-from-room-9",
    title: "Notes From Room 9",
    author: "Eli Mercer",
    month: "May 2026",
    hook: "The hotel guestbook knows who will disappear next.",
    synopsis:
      "A night receptionist finds tomorrow’s confessions in an old guestbook. Each entry draws him closer to Room 9, a room that does not exist on any floor plan.",
    excerpt: [
      "The ink was always dry before anyone checked in.",
      "Jonah turned the ledger toward the desk lamp: ROOM 9 — ARRIVING 2:14 AM — DO NOT ANSWER THE KNOCK TWICE. Below it, in his own handwriting, was tomorrow's date.",
    ],
    genres: ["Thriller", "Mystery"],
    atAGlance: [
      "🔑 Locked-Room Mystery",
      "📖 Foil-Stamped Case",
      "🌙 Late-Night Page-Turner",
      "💬 #1 Group Chat Debate",
    ],
    testimonials: [
      { quote: "Claustrophobic tension with a final twist that floored our entire chat.", source: "Midnight Reads" },
      { quote: "You will check the hallway outside your own door.", source: "The Folio Wire" },
      { quote: "Sharp, eerie, and wildly propulsive.", source: "Bookish Quarterly" },
    ],
    contentWarnings: "Psychological suspense, disappearance, and unsettling hotel imagery.",
    palette: "#ee5a45",
    accent: "#f8e7c5",
    motif: "09",
    image: "/images/book-2.jpg",
    cardBg: "#14151f",
    cardText: "#ffffff",
    coverTextColor: "#f9e7c9",
    rating: "4.7",
  },
  {
    id: 3,
    slug: "soft-launch",
    title: "Soft Launch",
    author: "Nia Flores",
    month: "May 2026",
    hook: "Two rivals fake a romance and accidentally go off-script.",
    synopsis:
      "Competing creative directors agree to stage the internet’s perfect romance. Their campaign is flawless—until the private moments start feeling more honest than the posts.",
    excerpt: [
      "Rule one of a believable soft launch: never show the whole face—just a sleeve, a thumb, and an espresso cup too close to hers.",
      "\"You're smiling too hard,\" Mateo whispered across the booth. \"The brief says candid, not smug.\"",
    ],
    genres: ["Romance"],
    atAGlance: [
      "💘 Fake Dating + Rivals",
      "⚡ Early Release Pick",
      "☕ Cozy Banter Energy",
      "✨ Reader Favorite 4.9★",
    ],
    testimonials: [
      { quote: "Pure sparkling banter with surprising tenderness underneath.", source: "Hearts & Hardcovers" },
      { quote: "I read the last eighty pages standing on my kitchen counter.", source: "Club Member Jules K." },
      { quote: "A smart rom-com about performing life online vs. actually living it.", source: "The Paper Dispatch" },
    ],
    contentWarnings: "Mild workplace stress and family pressure.",
    palette: "#ff7b94",
    accent: "#562185",
    motif: "♥",
    image: "/images/book-3.jpg",
    cardBg: "#c2b4eb",
    cardText: "#111111",
    coverTextColor: "#3b1249",
    badge: "EARLY RELEASE",
    badgeBg: "#2de124",
    badgeText: "#111111",
    rating: "4.9",
  },
  {
    id: 4,
    slug: "the-last-lightkeeper",
    title: "The Last Lightkeeper",
    author: "Jon Bell",
    month: "May 2026",
    hook: "One remote beacon. One message from a century ahead.",
    synopsis:
      "On a frozen moon, the last lightkeeper receives a distress call dated one hundred years in the future and risks everything to answer it.",
    excerpt: [
      "The beacon swept forty kilometers of cratered ice every eleven seconds.",
      "When the relay crackled at 03:40 station time, it did not bring supply schedules from Europa—it carried a voice calling Mara by a name she hadn't given anyone yet.",
    ],
    genres: ["Sci-fi", "Mystery"],
    atAGlance: [
      "🪐 Atmospheric Sci-Fi",
      "📡 Time-Loop Mystery",
      "❄️ Solo Outpost Setting",
      "📖 Matte Linen Hardcover",
    ],
    testimonials: [
      { quote: "Quietly devastating sci-fi with a puzzle box heart.", source: "Orbit Bookshelf" },
      { quote: "Reads like a warm lantern glowing in deep vacuum.", source: "Nova Reader Club" },
      { quote: "Impossible to guess where the final transmission leads.", source: "Margin Notes" },
    ],
    contentWarnings: "Isolation themes and sci-fi peril.",
    palette: "#143f3a",
    accent: "#ffb330",
    motif: "◉",
    image: "/images/book-4.jpg",
    cardBg: "#143f3a",
    cardText: "#ffffff",
    coverTextColor: "#ffe4a3",
    rating: "4.6",
  },
  {
    id: 5,
    slug: "little-gods-at-dusk",
    title: "Little Gods at Dusk",
    author: "S. K. Arden",
    month: "May 2026",
    hook: "A family reunion, a locked garden, and hungry old magic.",
    synopsis:
      "Four estranged cousins return to the house where they spent one strange summer. At dusk, the garden remembers every promise they broke.",
    excerpt: [
      "The wrought-iron gate still clicked in three-four time, though nobody had oiled its hinges since nineteen-ninety-eight.",
      "By the time the fireflies lifted out of the hellebore, all four cousins remembered why they had sworn never to stand on the gravel together after sunset.",
    ],
    genres: ["Horror", "Fantasy"],
    atAGlance: [
      "🕯️ Gothic Folk Horror",
      "🌿 Read Riot Original",
      "🌕 Family Secrets",
      "✨ Custom Endpapers",
    ],
    testimonials: [
      { quote: "Creepy, tender, and impossible to read with the lights off.", source: "Club Member Ari M." },
      { quote: "Every flower in this garden has teeth and a memory.", source: "Nocturne Digest" },
      { quote: "Modern gothic perfection.", source: "Spine & Ink" },
    ],
    contentWarnings: "Supernatural folk horror, family conflict, and eerie botanicals.",
    palette: "#4f1c59",
    accent: "#c9e850",
    motif: "☾",
    image: "/images/book-5.jpg",
    cardBg: "#eb3b34",
    cardText: "#ffffff",
    coverTextColor: "#d9f56c",
    badge: "READ RIOT ORIGINAL",
    badgeBg: "#a4f6f8",
    badgeText: "#111111",
    rating: "4.9",
    isExclusive: true,
  },
  {
    id: 6,
    slug: "borrowed-weather",
    title: "Borrowed Weather",
    author: "June Ishikawa",
    month: "May 2026",
    hook: "Tender poems for every season we outgrow.",
    synopsis:
      "A vivid collection about cities, chosen family, grief, and the small forecasts we make for one another when the future feels uncertain.",
    excerpt: [
      "October lent us two warm afternoons / and an umbrella with one bent rib.",
      "We walked three bridges before admitting / that every coat pocket still smelled of April rain.",
    ],
    genres: ["Poetry", "Literary Fiction"],
    atAGlance: [
      "☁️ Illustrated Poetry",
      "💛 Gift-Worthy Edition",
      "🏙️ City & Chosen Family",
      "✨ Fan-Voted Classic",
    ],
    testimonials: [
      { quote: "I underlined half the book and bought another for my best friend.", source: "Club Member Noor S." },
      { quote: "Every stanza feels like sunlight over blue slate roofs.", source: "Verse & Vellum" },
      { quote: "A slim volume you will carry in your tote all year.", source: "Reader Gazette" },
    ],
    contentWarnings: "Reflective themes of grief and seasonal change.",
    palette: "#f2c84b",
    accent: "#1e4ece",
    motif: "☁",
    image: "/images/book-6.jpg",
    cardBg: "#fbf7e8",
    cardText: "#111111",
    coverTextColor: "#153bc3",
    rating: "4.8",
  },
  {
    id: 7,
    slug: "velvet-alarms",
    title: "Velvet Alarms",
    author: "Camille Ortiz",
    month: "April 2026",
    hook: "A publicist accidentally invents a pop star who never existed.",
    synopsis:
      "After a late-night prank press release spirals into sold-out arenas, one frazzled crisis manager has seventy-two hours to keep the lie—and her job—alive.",
    excerpt: [
      "Nobody checks whether a singer exists when the merch sells out before breakfast.",
      "\"Just pick up the red payphone,\" Nora whispered. \"Half the music industry is running on velvet smoke anyway.\"",
    ],
    genres: ["Satire", "Romance"],
    atAGlance: [
      "☎️ Sharp Media Satire",
      "💘 Slow-Burn Chaos",
      "🪩 Pop-Art Jacket",
      "⚡ Debut Author",
    ],
    testimonials: [
      { quote: "Razor-funny and weirdly romantic.", source: "Pop Print Review" },
      { quote: "Impossible not to root for the disaster.", source: "Weekend Page" },
      { quote: "Read Riot's funniest pick of the spring.", source: "Member Digest" },
    ],
    contentWarnings: "Workplace burnout and comedic chaos.",
    palette: "#8f163b",
    accent: "#ff88c8",
    motif: "☎️",
    image: "/images/book-7.jpg",
    cardBg: "#fd48f2",
    cardText: "#111111",
    coverTextColor: "#fff0f8",
    badge: "DEBUT PICK",
    badgeBg: "#ffd24a",
    badgeText: "#111111",
    rating: "4.7",
  },
  {
    id: 8,
    slug: "the-orchard-clockmaker",
    title: "The Orchard Clockmaker",
    author: "Hector Lin",
    month: "April 2026",
    hook: "Every autumn, the grove grows clocks instead of tangerines.",
    synopsis:
      "In a valley where lost hours ripen on branches, an apprentice horologist must repair a broken summer before winter freezes the orchard forever.",
    excerpt: [
      "You could tell a ripe pocket watch by the hum inside its rind.",
      "If you picked it too early, Tuesdays tasted bitter for a fortnight.",
    ],
    genres: ["Magical Realism", "Fantasy"],
    atAGlance: [
      "🍊 Magical Realism",
      "🕰️ Heirloom Craft",
      "✨ Cozy & Atmospheric",
      "🏆 Member Favorite",
    ],
    testimonials: [
      { quote: "Pure tactile enchantment from cover to cover.", source: "Grove & Guild" },
      { quote: "Smells like citrus peel, brass, and memory.", source: "Paperback Club" },
      { quote: "A masterclass in gentle whimsy.", source: "Literary Post" },
    ],
    contentWarnings: "Themes of aging and passing time.",
    palette: "#6b5bb8",
    accent: "#ffd24a",
    motif: "🍊",
    image: "/images/book-8.jpg",
    cardBg: "#1ce8ed",
    cardText: "#111111",
    coverTextColor: "#fffbe6",
    rating: "4.8",
  },
  {
    id: 9,
    slug: "dinner-at-the-glass-house",
    title: "Dinner at the Glass House",
    author: "Beatrice Vance",
    month: "March 2026",
    hook: "Seven heirs, one snowed-in conservatory, and a will written in cipher.",
    synopsis:
      "Invited to a botanical estate during the blizzard of 1924, a sharp-tongued archivist has until dawn to decode a cryptic inheritance before the guests turn on each other.",
    excerpt: [
      "Through the frosted glass panes, the ferns leaned in as if listening to the soup course.",
      "\"Whoever hides the last key,\" Uncle Arthur's recording crackled, \"owns the roof over all seven of your heads.\"",
    ],
    genres: ["Historical", "Mystery"],
    atAGlance: [
      "🕯️ 1920s Winter Mystery",
      "🌿 Glass Conservatory Setting",
      "🔍 Puzzle & Cipher",
      "📖 Linen Hardcover",
    ],
    testimonials: [
      { quote: "Cozy Agatha Christie spirit with gorgeous botanical flair.", source: "Winter Readers" },
      { quote: "Crackles like candlelight against snow.", source: "Archivist Review" },
      { quote: "Every suspect gets a moment to shine.", source: "Club Pick Note" },
    ],
    contentWarnings: "Classic mystery peril and inheritance drama.",
    palette: "#1a234e",
    accent: "#ffd573",
    motif: "🕯️",
    image: "/images/book-9.svg",
    cardBg: "#3b308f",
    cardText: "#ffffff",
    coverTextColor: "#ffe3a8",
    rating: "4.7",
  },
  {
    id: 10,
    slug: "postcards-from-tuesday",
    title: "Postcards From Tuesday",
    author: "Sora Takahashi",
    month: "March 2026",
    hook: "A year of quitting the algorithm, buying train tickets, and learning to stay.",
    synopsis:
      "Told in fifty-two sunlit dispatches from seaside towns and neighborhood bakeries, this memoir celebrates slow mornings, clumsy friendships, and starting over at thirty.",
    excerpt: [
      "Rule for every Tuesday in exile: buy fruit from whoever is singing, and never check work email before lunch.",
      "By week nineteen, even the stray orange cat on the seawall knew my coffee order.",
    ],
    genres: ["Memoir", "Literary Fiction"],
    atAGlance: [
      "📮 Warm Travel Memoir",
      "☀️ Sunlit Coastal Essays",
      "🎨 Sketchbook Motifs",
      "💛 Comfort Read",
    ],
    testimonials: [
      { quote: "Feels like a two-hour phone call with your wisest friend.", source: "Morning Shelf" },
      { quote: "Made me book a train ticket the same afternoon.", source: "Coastline Press" },
      { quote: "Joyful, unhurried, and deeply generous.", source: "Member Review" },
    ],
    contentWarnings: "Reflections on burnout recovery.",
    palette: "#1592a8",
    accent: "#ffd24a",
    motif: "📮",
    image: "/images/book-10.jpg",
    cardBg: "#ffd24a",
    cardText: "#111111",
    coverTextColor: "#14264e",
    rating: "4.8",
  },
];

export const genres = [
  { name: "Romance", icon: Heart, color: "#ff8297" },
  { name: "Fantasy", icon: WandSparkles, color: "#bfa3ff" },
  { name: "Thriller", icon: Search, color: "#ff765e" },
  { name: "Horror", icon: MoonStar, color: "#9ac45b" },
  { name: "Sci-fi", icon: Orbit, color: "#67cde0" },
  { name: "Literary Fiction", icon: BookOpen, color: "#f1b644" },
  { name: "Mystery", icon: Search, color: "#88a6ff" },
  { name: "Poetry", icon: Sparkles, color: "#f5a9d3" },
  { name: "Memoir", icon: BookOpen, color: "#e1a982" },
  { name: "Surprise me", icon: Sparkles, color: "#ffd941" },
];

export const faqs = [
  {
    q: "How does membership work?",
    a: "Each month, explore a fresh edit of books, build your box, and check out when you’re ready. This demo keeps everything flexible and easy to edit.",
  },
  {
    q: "Can I choose my books?",
    a: "Absolutely. Every box is reader-built—you choose the titles that match your mood.",
  },
  {
    q: "How many books can I add?",
    a: "For this sample experience, you can add up to three books to your monthly box.",
  },
  {
    q: "Can I pause or cancel?",
    a: "The intended membership is flexible. Account controls shown here are placeholders and would connect to your billing provider.",
  },
  {
    q: "Where do you deliver?",
    a: "Delivery regions have not been set yet. Add your real shipping coverage here before launch.",
  },
  {
    q: "Can I gift a membership?",
    a: "Yes. The recipient can choose their own reads, so there’s no need to guess what’s already on their shelf.",
  },
];

export type FaqCategory = {
  id: string;
  title: string;
  emoji: string;
  colorKey: "cyan" | "green" | "pink" | "periwinkle" | "yellow" | "orange";
  items: { q: string; a: string }[];
};

export const faqCategories: FaqCategory[] = [
  {
    id: "membership",
    title: "Membership",
    emoji: "📦",
    colorKey: "cyan",
    items: [
      faqs[0],
      faqs[3],
      {
        q: "When do new monthly picks drop?",
        a: "New Read Riot picks drop on the 1st of every month so you can build your box before plans fill up.",
      },
    ],
  },
  {
    id: "shipping",
    title: "Shipping",
    emoji: "🚚",
    colorKey: "green",
    items: [
      faqs[4],
      {
        q: "How are monthly boxes packaged?",
        a: "Each box ships in our colorful signature hardcover mailer with a matching bookmark for every pick.",
      },
    ],
  },
  {
    id: "books",
    title: "Books",
    emoji: "📚",
    colorKey: "pink",
    items: [
      faqs[1],
      faqs[2],
      {
        q: "Are Read Riot books hardcover editions?",
        a: "Yes—our curated club editions are designed for keeping, loaning, and showing off on your bedside stack.",
      },
      {
        q: "What if I want to browse older months?",
        a: "Head to All Books anytime to filter across past and current drops by genre, mood, or title.",
      },
    ],
  },
  {
    id: "gifting",
    title: "Gifting",
    emoji: "🎁",
    colorKey: "periwinkle",
    items: [
      faqs[5],
      {
        q: "How does a recipient redeem their gift?",
        a: "Gift memberships deliver a ready-to-share digital card so your favourite bookworm can pick their own stories.",
      },
    ],
  },
  {
    id: "merch",
    title: "Merch",
    emoji: "👜",
    colorKey: "yellow",
    items: [
      {
        q: "Do I need a subscription to buy the bookish tote?",
        a: "Nope! Anyone can snag the limited-edition Read Riot canvas tote while supplies last.",
      },
      {
        q: "Will a hardcover book fit in the outer pocket?",
        a: "Yes—the front slip pocket is sized specifically for your current hardcover read and bookmark.",
      },
    ],
  },
  {
    id: "general",
    title: "General & Contact",
    emoji: "💌",
    colorKey: "orange",
    items: [
      {
        q: "How do I join the reader group chat?",
        a: "Member threads unlock inside your Read Riot account—swap theories, hot takes, and 2 a.m. voice notes.",
      },
      {
        q: "How can I reach the Read Riot team?",
        a: "Drop us a line anytime at hello@readriot.example and we'll get right back to you.",
      },
    ],
  },
];

export const reactions = [
  {
    initials: "AM",
    name: "Ari M.",
    book: "Little Gods at Dusk",
    text: "Creepy, tender, and impossible to read with the lights off. Five stars.",
  },
  {
    initials: "JK",
    name: "Jules K.",
    book: "Soft Launch",
    text: "The banter! The yearning! I missed my stop because of chapter twelve.",
  },
  {
    initials: "NS",
    name: "Noor S.",
    book: "Borrowed Weather",
    text: "I underlined half the book and immediately bought one for my best friend.",
  },
  {
    initials: "TL",
    name: "Theo L.",
    book: "The Sea Between Stars",
    text: "A strange, gorgeous world I didn’t want to leave.",
  },
];

export const giftRegions = {
  USA: {
    currency: "$",
    tiers: [
      { duration: "1-Month Gift", books: "Up to 3 books", price: "$—", note: "sample tier placeholder" },
      { duration: "3-Month Gift", books: "Up to 9 books", price: "$—", note: "sample tier placeholder" },
      { duration: "6-Month Gift", books: "Up to 18 books", price: "$—", note: "sample tier placeholder" },
      { duration: "12-Month Gift", books: "Up to 36 books", price: "$—", note: "sample tier placeholder" },
    ],
  },
  Canada: {
    currency: "C$",
    tiers: [
      { duration: "1-Month Gift", books: "Up to 3 books", price: "C$—", note: "sample tier placeholder" },
      { duration: "3-Month Gift", books: "Up to 9 books", price: "C$—", note: "sample tier placeholder" },
      { duration: "6-Month Gift", books: "Up to 18 books", price: "C$—", note: "sample tier placeholder" },
      { duration: "12-Month Gift", books: "Up to 36 books", price: "C$—", note: "sample tier placeholder" },
    ],
  },
  UK: {
    currency: "£",
    tiers: [
      { duration: "1-Month Gift", books: "Up to 3 books", price: "£—", note: "sample tier placeholder" },
      { duration: "3-Month Gift", books: "Up to 9 books", price: "£—", note: "sample tier placeholder" },
      { duration: "6-Month Gift", books: "Up to 18 books", price: "£—", note: "sample tier placeholder" },
      { duration: "12-Month Gift", books: "Up to 36 books", price: "£—", note: "sample tier placeholder" },
    ],
  },
};

export const choiceWinners = [
  {
    yearTop: "20",
    yearBottom: "26",
    title: "Members’ Choice 2026",
    author: "Next voting round: Fall 2026",
    upcoming: true,
    book: books[0],
  },
  {
    yearTop: "20",
    yearBottom: "25",
    title: "Little Gods at Dusk",
    author: "S. K. Arden",
    upcoming: false,
    book: books[4],
    initials: "SA",
  },
  {
    yearTop: "20",
    yearBottom: "24",
    title: "The Sea Between Stars",
    author: "Mara Venn",
    upcoming: false,
    book: books[0],
    initials: "MV",
  },
  {
    yearTop: "20",
    yearBottom: "23",
    title: "Borrowed Weather",
    author: "June Ishikawa",
    upcoming: false,
    book: books[5],
    initials: "JI",
  },
];

export const merchFeatures = [
  {
    id: "pocket",
    title: "Hidden pocket, big secrets",
    description:
      "Inside lives a zippered pocket sized for your subway card, reading glasses, annotation tabs, or three emergency paperbacks.",
    image: "/images/merch-tote-2.svg",
    alt: "Close-up illustration of the hidden interior pocket and brass zipper",
  },
  {
    id: "zipper",
    title: "Easy on the eyes (and ears)",
    description:
      "Reinforced stitching, wide shoulder straps, and a smooth brass zipper keep your latest hardcovers dry from downpours and coffee commutes.",
    image: "/images/merch-tote-1.svg",
    alt: "Illustrated Read Riot heavyweight canvas tote bag with bold magenta badge motif",
  },
  {
    id: "fabric",
    title: "Tough where it counts",
    description:
      "16oz organic cotton duck canvas stands upright beside your desk or park blanket and softens with every chapter you carry.",
    image: "/images/merch-tote-3.svg",
    alt: "Heavyweight 16oz woven canvas detail and reinforced base stitchwork",
  },
];
