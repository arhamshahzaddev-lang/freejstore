import type { Vendor } from "./types";

export const vendors: Vendor[] = [
  {
    slug: "beit-al-teen",
    name: "Beit Al Teen",
    family: "The Al Marzooqi family",
    emirate: "Ras Al Khaimah",
    established: 1998,
    craft: "Hand-thrown pottery",
    tagline: "Three generations, one wheel, a lot of clay under the nails.",
    story: [
      "Beit Al Teen started as a shed behind the family house in Ras Al Khaimah, with one kick-wheel that Grandfather Salem built from a truck axle and a great deal of stubbornness.",
      "Today his daughter Mariam runs the studio and her two sons pack the orders after school. The wheel is still there. It still wobbles. Everyone insists it throws better that way.",
      "Every piece is fired in a small gas kiln on the roof, which means batches are small, glazes vary slightly, and no two bowls are ever quite twins.",
    ],
    palette: "teal",
    motif: "pottery",
    rating: 4.9,
    reviewCount: 312,
    productCount: 24,
    meetTheFamily: [
      {
        question: "Who taught you?",
        answer:
          "My father, badly and loudly, over about eleven years. I taught my sons the same way.",
      },
      {
        question: "What is always playing in the studio?",
        answer: "The radio, or my youngest arguing with the radio.",
      },
      {
        question: "One thing buyers never expect?",
        answer:
          "How heavy a good bowl should feel. Light pottery is a shortcut.",
      },
    ],
    values: ["Family run", "Made to order", "Local clay"],
  },
  {
    slug: "sadu-sisters",
    name: "Sadu Sisters",
    family: "Noura & Hessa Al Kaabi",
    emirate: "Abu Dhabi",
    established: 2016,
    craft: "Sadu weaving & textiles",
    tagline: "Bedouin geometry, woven slowly, in colours our grandmother chose.",
    story: [
      "Noura and Hessa learned Sadu weaving from their grandmother in Al Ain, sitting on the floor of her majlis with a ground loom and instructions delivered mostly as sighs.",
      "They kept her pattern notebook. Every rug and cushion in the shop traces back to a page in it, sometimes exactly, sometimes argued over for a week first.",
      "Weaving is slow on purpose here. A single floor cushion is roughly four evenings of work, and they will tell you so before you buy it.",
    ],
    palette: "clay",
    motif: "weave",
    rating: 4.8,
    reviewCount: 204,
    productCount: 18,
    meetTheFamily: [
      {
        question: "Whose pattern is the bestseller?",
        answer: "Grandmother's. It is always grandmother's. We have accepted it.",
      },
      {
        question: "Hardest part of the craft?",
        answer: "Tension. In the loom and between sisters.",
      },
      {
        question: "What do you want people to feel?",
        answer: "That someone sat down for a long time to make this for them.",
      },
    ],
    values: ["Women led", "Heritage craft", "Natural dyes"],
  },
  {
    slug: "attar-house",
    name: "Attar House",
    family: "The Bilal family",
    emirate: "Sharjah",
    established: 2009,
    craft: "Oud, bakhoor & attar blending",
    tagline: "A recipe book, a copper burner, and no interest in shortcuts.",
    story: [
      "Abu Yusuf blended his first bakhoor for his own wedding because the shop version smelled, in his words, like a taxi. The guests asked for jars. He has been making it since.",
      "The blending room in Sharjah is small and smells like a cathedral. His wife Rania handles the oils; their daughter handles everything involving a computer.",
      "Nothing is synthetic-heavy, nothing is rushed, and the aging cabinet is off limits to visitors — a rule enforced with real seriousness.",
    ],
    palette: "plum",
    motif: "lantern",
    rating: 4.9,
    reviewCount: 428,
    productCount: 31,
    meetTheFamily: [
      {
        question: "How long does a blend rest?",
        answer: "Six weeks minimum. The good one rests four months.",
      },
      {
        question: "Most common mistake at home?",
        answer: "Too much on the coal. A pinch. Always a pinch.",
      },
      {
        question: "A scent memory?",
        answer: "My mother's kitchen at Eid. I have been chasing it since 2009.",
      },
    ],
    values: ["Small batch", "Aged in house", "Family recipe"],
  },
  {
    slug: "nakhla-pantry",
    name: "Nakhla Pantry",
    family: "The Haddad family",
    emirate: "Dubai",
    established: 2019,
    craft: "Dates, preserves & pantry goods",
    tagline: "From our farm in Liwa to a jar with our handwriting on it.",
    story: [
      "The Haddads have farmed dates in Liwa for longer than anyone kept records of. What is new is the pantry: stuffed dates, date syrup, chilli honey and preserves made in the family kitchen in Dubai.",
      "Labels are handwritten because the first batch was, and customers complained when they tried printing them.",
      "Everything is made in runs of a few hundred jars. When a flavour sells out it genuinely is out, usually until the next harvest.",
    ],
    palette: "saffron",
    motif: "grain",
    rating: 4.7,
    reviewCount: 517,
    productCount: 22,
    meetTheFamily: [
      {
        question: "Best date, honestly?",
        answer: "Khalas. Anyone who says otherwise is selling something else.",
      },
      {
        question: "Who writes the labels?",
        answer: "My mother, and lately my niece, whose handwriting is better.",
      },
      {
        question: "Busiest week of the year?",
        answer: "The one before Ramadan. We do not sleep. We do not mind.",
      },
    ],
    values: ["Farm to jar", "Seasonal", "No preservatives"],
  },
  {
    slug: "khatt-atelier",
    name: "Khatt Atelier",
    family: "Yusuf & Layla Rahman",
    emirate: "Dubai",
    established: 2014,
    craft: "Arabic calligraphy & prints",
    tagline: "Ink, patience, and one very expensive reed pen.",
    story: [
      "Yusuf trained in classical Thuluth for nine years before he sold a single piece. Layla, a graphic designer, is the reason any of it ever reached a wall outside their flat.",
      "They work as a pair: he writes, she composes and prints. Arguments about spacing are constant and, they claim, productive.",
      "Commissions are open a few weeks a year — usually names, verses and wedding pieces — and they cap them so nothing gets rushed.",
    ],
    palette: "sand",
    motif: "arch",
    rating: 4.9,
    reviewCount: 176,
    productCount: 19,
    meetTheFamily: [
      {
        question: "How long to write one line?",
        answer: "Ten seconds. After about nine years of preparation.",
      },
      {
        question: "Who chooses the colours?",
        answer: "Layla. This was settled early and permanently.",
      },
      {
        question: "Favourite commission?",
        answer:
          "A grandmother's name for her ninetieth birthday. Six of us cried.",
      },
    ],
    values: ["Classically trained", "Archival inks", "Commissions open"],
  },
  {
    slug: "lulu-and-rope",
    name: "Lulu & Rope",
    family: "The Al Suwaidi brothers",
    emirate: "Umm Al Quwain",
    established: 2012,
    craft: "Pearl, rope & coastal goods",
    tagline: "Our grandfather dived for pearls. We mostly tie knots.",
    story: [
      "Saeed and Khalid grew up on the creek in Umm Al Quwain, where their grandfather was a pearl diver and their father repaired boats.",
      "The shop is what happened when the boat-rope skills met an interest in jewellery: knotted bracelets, pearl-drop pieces, driftwood hooks and lamps.",
      "They still source shell locally and still cannot be talked into using plastic cord.",
    ],
    palette: "teal",
    motif: "wave",
    rating: 4.7,
    reviewCount: 143,
    productCount: 16,
    meetTheFamily: [
      {
        question: "Real pearls?",
        answer: "Real, small, and imperfect. That is the point of them.",
      },
      {
        question: "How many knots do you know?",
        answer: "Khalid says forty. It is nine, used well.",
      },
      {
        question: "Where do you work?",
        answer: "The old boat shed. It leaks. We are attached to it.",
      },
    ],
    values: ["Coastal sourced", "Natural fibres", "Brothers run"],
  },
  {
    slug: "little-lantern",
    name: "Little Lantern",
    family: "Amal Farouk & daughters",
    emirate: "Ajman",
    established: 2020,
    craft: "Children's toys & keepsakes",
    tagline: "Made at the kitchen table, tested by very honest critics.",
    story: [
      "Amal started sewing soft toys during a long quiet year at home, mostly to keep her own three daughters occupied.",
      "The girls became the quality control department and remain merciless. If a camel is not huggable, it does not ship.",
      "Everything is cotton, wool and wooden — no plastics, no batteries, nothing that beeps at 6am.",
    ],
    palette: "palm",
    motif: "star",
    rating: 4.8,
    reviewCount: 289,
    productCount: 21,
    meetTheFamily: [
      {
        question: "Who names the toys?",
        answer: "My middle daughter. This is why there is a camel called Steve.",
      },
      {
        question: "Safety?",
        answer: "Embroidered eyes only. No buttons, ever, on anything.",
      },
      {
        question: "What is next?",
        answer: "A cloth book of Gulf animals. It is nearly finished.",
      },
    ],
    values: ["No plastics", "Child safe", "Mother led"],
  },
  {
    slug: "tarz-studio",
    name: "Tarz Studio",
    family: "The Qassim family",
    emirate: "Fujairah",
    established: 2017,
    craft: "Embroidery & talli trim",
    tagline: "Gold thread, steady hands, and a hundred-year-old stitch.",
    story: [
      "Talli — the braided metallic trim that edges a traditional thobe — is disappearing. Fatima Qassim refused to let it happen quietly.",
      "She teaches it to eleven women in Fujairah and to her own daughters, and Tarz Studio sells what the group makes: trims, cuffs, bags and framed panels.",
      "Each piece carries the initials of whoever braided it, stitched into the reverse.",
    ],
    palette: "rose",
    motif: "bloom",
    rating: 4.9,
    reviewCount: 158,
    productCount: 17,
    meetTheFamily: [
      {
        question: "How long to learn talli?",
        answer: "To do it? A month. To do it well? Ask me in a decade.",
      },
      {
        question: "Why sign the reverse?",
        answer: "Because a maker with no name becomes a factory.",
      },
      {
        question: "Who is the fastest?",
        answer: "Umm Khalid, who is seventy-one, and knows it.",
      },
    ],
    values: ["Endangered craft", "Collective made", "Signed by maker"],
  },
];

export const vendorBySlug = (slug: string) =>
  vendors.find((v) => v.slug === slug);
