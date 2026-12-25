window.SAMPLE_DATA = {
 "taxonomy": [
  {
   "cluster_id": "CL01",
   "label": "Sizing Confusion",
   "description": "Mismatch between expected and actual dimensions, capacity, or fit",
   "keywords": "too small;too big;doesn't fit;smaller than expected;wrong size;tight fit;capacity off",
   "severity_weight": "4",
   "action_1": "Add exact dimension diagram to gallery image 2",
   "action_2": "Update listing title with key size metric",
   "action_3": "Add negative keywords for mismatched size intents"
  },
  {
   "cluster_id": "CL02",
   "label": "Durability & Hardware",
   "description": "Premature wear, breakage, leaks, or failing seals/latches",
   "keywords": "broke;leaking;cracked;stopped working;loose seal;dented easily;zipper failed",
   "severity_weight": "5",
   "action_1": "Open QC inspection ticket with supplier batch",
   "action_2": "Add stress-test proof callout to bullet 3",
   "action_3": "Flag defective SKU lots for warehouse quarantine"
  },
  {
   "cluster_id": "CL03",
   "label": "Packaging Damage",
   "description": "Outer box crushed, missing inserts, or transit scuffing",
   "keywords": "damaged box;crushed;scratched;arrived bent;poor packaging;no bubble wrap",
   "severity_weight": "3",
   "action_1": "Upgrade protective sleeve specification with fulfillment",
   "action_2": "Insert transit-proof photo into support macro",
   "action_3": "Audit carrier damage rate for past 30 days"
  },
  {
   "cluster_id": "CL04",
   "label": "Instructions Unclear",
   "description": "Confusing setup, care steps, or maintenance guides",
   "keywords": "no manual;confusing;hard to clean;how to wash;unclear setup;missing guide",
   "severity_weight": "3",
   "action_1": "Publish 3-step visual care card in listing A+ content",
   "action_2": "Update post-purchase email with quick-start FAQ",
   "action_3": "Add care-instruction macro for common support tickets"
  },
  {
   "cluster_id": "CL05",
   "label": "Battery & Performance",
   "description": "Subpar thermal retention, runtime, power output, or speed",
   "keywords": "doesn't stay cold;short battery;weak suction;loses heat;slow charge;overheats",
   "severity_weight": "4",
   "action_1": "Re-verify performance claim against lab test sheet",
   "action_2": "Revise hero bullet to state realistic test conditions",
   "action_3": "Add negative keywords for extreme-use claims"
  },
  {
   "cluster_id": "CL06",
   "label": "Odor & Material",
   "description": "Unpleasant chemical smell, taste transfer, or rough finish",
   "keywords": "weird smell;metallic taste;plastic odor;cheap feel;rough edges;sticky coating",
   "severity_weight": "4",
   "action_1": "Request material safety and rinse test from vendor",
   "action_2": "Add first-wash tip to packaging insert card",
   "action_3": "Create replacement macro for odor complaints"
  },
  {
   "cluster_id": "CL07",
   "label": "Compatibility",
   "description": "Does not fit standard holders, mounts, chargers, or accessories",
   "keywords": "won't fit cupholder;incompatible;wrong adapter;doesn't attach;missing cable",
   "severity_weight": "4",
   "action_1": "State exact diameter/port spec in bullet 1",
   "action_2": "Add compatibility chart image to product gallery",
   "action_3": "Negate incompatible accessory search terms"
  },
  {
   "cluster_id": "CL08",
   "label": "Delivery Expectation",
   "description": "Late arrival, split shipment, or missing advertised parts",
   "keywords": "arrived late;missing lid;wrong color;delayed shipping;not as pictured",
   "severity_weight": "3",
   "action_1": "Audit fulfillment cut-off SLA and pick-list accuracy",
   "action_2": "Verify color swatch photos match warehouse inventory",
   "action_3": "Deploy delay-apology support macro with ETA link"
  },
  {
   "cluster_id": "CL09",
   "label": "Price & Value",
   "description": "Perceived high cost relative to build quality or included items",
   "keywords": "overpriced;not worth it;too expensive;better alternatives;cheap for price",
   "severity_weight": "2",
   "action_1": "Highlight multi-year warranty and included extras",
   "action_2": "Benchmark price against top 3 category peers",
   "action_3": "Test bundle offer to lift perceived order value"
  },
  {
   "cluster_id": "CL10",
   "label": "Positive Delight",
   "description": "Strong satisfaction with build, usability, design, or performance",
   "keywords": "love it;keeps ice;great quality;perfect size;well made;highly recommend",
   "severity_weight": "1",
   "action_1": "Extract top review phrases for hero ad copy",
   "action_2": "Feature UGC-style photo in social proof carousel",
   "action_3": "Pin top positive Q&A to listing top fold"
  }
 ],
 "products": [
  {
   "id": "P01",
   "name": "NorthLoop TrailFlask 750",
   "kind": "Insulated steel bottle",
   "price": 24.95,
   "reviews": [
    {
     "product_id": "P01",
     "review_id": "R001",
     "date": "2026-11-02",
     "rating": "5",
     "title": "Solid everyday flask",
     "body": "Keeps my water icy through an entire eight-hour shift and the matte finish feels sturdy.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P01",
     "review_id": "R002",
     "date": "2026-11-04",
     "rating": "2",
     "title": "Leaks when tipped",
     "body": "The gasket shifted after one week, and now it drips inside my backpack whenever it tilts.",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "review_id": "R003",
     "date": "2026-11-06",
     "rating": "4",
     "title": "Great insulation, tight lid",
     "body": "Cold retention is impressive, though the twist cap takes a firm grip to close properly.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P01",
     "review_id": "R004",
     "date": "2026-11-08",
     "rating": "1",
     "title": "Cap cracked on first drop",
     "body": "Dropped it from waist height onto pavement and the plastic cap hinge snapped clean off.",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "review_id": "R005",
     "date": "2026-11-10",
     "rating": "5",
     "title": "Best travel bottle",
     "body": "Fits neatly beside my laptop sleeve and does not sweat on my desk at all.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P01",
     "review_id": "R006",
     "date": "2026-11-12",
     "rating": "3",
     "title": "Too wide for my car",
     "body": "Love the steel body, but the base is just a few millimeters too wide for my sedan cupholder.",
     "cluster_id": "CL07"
    },
    {
     "product_id": "P01",
     "review_id": "R007",
     "date": "2026-11-14",
     "rating": "2",
     "title": "Dripping spout issue",
     "body": "No matter how tight I screw the lid, lukewarm coffee still seeps around the silicone ring.",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "review_id": "R008",
     "date": "2026-11-16",
     "rating": "4",
     "title": "Good build overall",
     "body": "Solid weight in the hand and keeps iced tea cold from morning until evening.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P01",
     "review_id": "R009",
     "date": "2026-11-18",
     "rating": "3",
     "title": "Slightly metallic aftertaste",
     "body": "Had a faint steel smell out of the box, which mostly faded after two baking-soda washes.",
     "cluster_id": "CL06"
    },
    {
     "product_id": "P01",
     "review_id": "R010",
     "date": "2026-11-20",
     "rating": "1",
     "title": "Ruined my gym bag",
     "body": "The flip latch popped open unprompted in my duffel bag and soaked my spare clothes.",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "review_id": "R011",
     "date": "2026-11-22",
     "rating": "4",
     "title": "Arrived with scuffed box",
     "body": "The shipping box was crushed on one corner, though the bottle itself only had a tiny mark.",
     "cluster_id": "CL03"
    },
    {
     "product_id": "P01",
     "review_id": "R012",
     "date": "2026-11-24",
     "rating": "5",
     "title": "Zero condensation",
     "body": "Works exactly as described for hiking trails and morning commutes alike.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P01",
     "review_id": "R013",
     "date": "2026-11-26",
     "rating": "3",
     "title": "Unclear dishwasher rules",
     "body": "The card inside never said if the powder coating is dishwasher safe, so I hand-wash everything.",
     "cluster_id": "CL04"
    },
    {
     "product_id": "P01",
     "review_id": "R014",
     "date": "2026-11-28",
     "rating": "2",
     "title": "Seal loosened fast",
     "body": "Worked fine for ten days, then the inner O-ring started slipping out during rinsing.",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "review_id": "R015",
     "date": "2026-11-30",
     "rating": "5",
     "title": "Sturdy steel walls",
     "body": "Feels built to last and the loop handle makes carrying two bags much easier.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P01",
     "review_id": "R016",
     "date": "2026-12-02",
     "rating": "3",
     "title": "Doesn't fit bike cage",
     "body": "Nice bottle for a desk, but it refuses to slide into a standard aluminum bicycle bottle cage.",
     "cluster_id": "CL07"
    },
    {
     "product_id": "P01",
     "review_id": "R017",
     "date": "2026-12-04",
     "rating": "2",
     "title": "Latch broke in transit",
     "body": "The plastic carry loop arrived partially cracked and snapped the very first time I lifted it.",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "review_id": "R018",
     "date": "2026-12-06",
     "rating": "4",
     "title": "Good value for size",
     "body": "The 750ml volume is the sweet spot between portability and not refilling every hour.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P01",
     "review_id": "R019",
     "date": "2026-12-08",
     "rating": "3",
     "title": "Box smelled odd",
     "body": "Noticeable rubbery odor from the lid gasket on day one, took several hot rinses to clear.",
     "cluster_id": "CL06"
    },
    {
     "product_id": "P01",
     "review_id": "R020",
     "date": "2026-12-10",
     "rating": "5",
     "title": "Keeps coffee piping hot",
     "body": "Made pour-over at 7 AM and it was still genuinely warm past lunchtime.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P01",
     "review_id": "R021",
     "date": "2026-12-12",
     "rating": "2",
     "title": "Leaks from vent hole",
     "body": "A tiny trickle comes out of the pressure vent if you lay the bottle flat on a car seat.",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "review_id": "R022",
     "date": "2026-12-14",
     "rating": "4",
     "title": "Nice finish, fast delivery",
     "body": "Matte slate looks clean and resists fingerprints better than glossy stainless steel.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P01",
     "review_id": "R023",
     "date": "2026-12-16",
     "rating": "3",
     "title": "Expected a brush included",
     "body": "Thought cleaning instructions would cover narrow necks; hard to reach the bottom without a brush.",
     "cluster_id": "CL04"
    },
    {
     "product_id": "P01",
     "review_id": "R024",
     "date": "2026-12-18",
     "rating": "3",
     "title": "Outer sleeve dented",
     "body": "Mail carrier bent the retail box edge; the bottle works fine, just not gift-ready.",
     "cluster_id": "CL03"
    },
    {
     "product_id": "P01",
     "review_id": "R025",
     "date": "2026-12-20",
     "rating": "5",
     "title": "Reliable daily driver",
     "body": "Third week using it daily at work and it still looks brand new.",
     "cluster_id": "CL10"
    }
   ],
   "returns": [
    {
     "product_id": "P01",
     "reason_id": "RR01",
     "reason_text": "Lid leaks when bottle is tilted",
     "count": "14",
     "refund_total_usd": "349.30",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "reason_id": "RR02",
     "reason_text": "Cap latch or hinge cracked",
     "count": "9",
     "refund_total_usd": "224.55",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "reason_id": "RR03",
     "reason_text": "Silicone seal ring fell out",
     "count": "6",
     "refund_total_usd": "149.70",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "reason_id": "RR04",
     "reason_text": "Too wide for car cupholder",
     "count": "7",
     "refund_total_usd": "174.65",
     "cluster_id": "CL07"
    },
    {
     "product_id": "P01",
     "reason_id": "RR05",
     "reason_text": "Does not fit bike bottle cage",
     "count": "4",
     "refund_total_usd": "99.80",
     "cluster_id": "CL07"
    },
    {
     "product_id": "P01",
     "reason_id": "RR06",
     "reason_text": "Lingering rubber or metallic odor",
     "count": "5",
     "refund_total_usd": "124.75",
     "cluster_id": "CL06"
    },
    {
     "product_id": "P01",
     "reason_id": "RR07",
     "reason_text": "Retail box crushed or scuffed",
     "count": "4",
     "refund_total_usd": "99.80",
     "cluster_id": "CL03"
    },
    {
     "product_id": "P01",
     "reason_id": "RR08",
     "reason_text": "Smaller or bulkier than expected",
     "count": "3",
     "refund_total_usd": "74.85",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P01",
     "reason_id": "RR09",
     "reason_text": "Unclear dishwasher care rules",
     "count": "2",
     "refund_total_usd": "49.90",
     "cluster_id": "CL04"
    },
    {
     "product_id": "P01",
     "reason_id": "RR10",
     "reason_text": "Did not keep drink hot enough",
     "count": "2",
     "refund_total_usd": "49.90",
     "cluster_id": "CL05"
    }
   ],
   "terms": [
    {
     "product_id": "P01",
     "term_id": "T01",
     "term": "insulated steel water bottle 750ml",
     "clicks": "420",
     "spend_usd": "189.00",
     "orders": "38",
     "revenue_usd": "948.10",
     "intent": "buy",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P01",
     "term_id": "T02",
     "term": "leakproof stainless bottle for backpack",
     "clicks": "310",
     "spend_usd": "155.00",
     "orders": "19",
     "revenue_usd": "474.05",
     "intent": "buy",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "term_id": "T03",
     "term": "metal water bottle keeps cold 24 hours",
     "clicks": "280",
     "spend_usd": "126.00",
     "orders": "24",
     "revenue_usd": "598.80",
     "intent": "buy",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P01",
     "term_id": "T04",
     "term": "why does my insulated bottle leak",
     "clicks": "64",
     "spend_usd": "38.40",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "term_id": "T05",
     "term": "replacement silicone gasket for trail bottle",
     "clicks": "52",
     "spend_usd": "26.00",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "term_id": "T06",
     "term": "cracked flip lid water bottle fix",
     "clicks": "48",
     "spend_usd": "28.80",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "term_id": "T07",
     "term": "water bottle leaks in gym bag",
     "clicks": "41",
     "spend_usd": "24.60",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "term_id": "T08",
     "term": "750ml bottle fits car cupholder",
     "clicks": "145",
     "spend_usd": "65.25",
     "orders": "7",
     "revenue_usd": "174.65",
     "intent": "compare",
     "cluster_id": "CL07"
    },
    {
     "product_id": "P01",
     "term_id": "T09",
     "term": "narrow base insulated bottle for bike cage",
     "clicks": "88",
     "spend_usd": "39.60",
     "orders": "2",
     "revenue_usd": "49.90",
     "intent": "compare",
     "cluster_id": "CL07"
    },
    {
     "product_id": "P01",
     "term_id": "T10",
     "term": "trailflask 750 vs wide mouth steel bottle",
     "clicks": "95",
     "spend_usd": "42.75",
     "orders": "8",
     "revenue_usd": "199.60",
     "intent": "compare",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P01",
     "term_id": "T11",
     "term": "matte black steel water bottle",
     "clicks": "260",
     "spend_usd": "117.00",
     "orders": "22",
     "revenue_usd": "548.90",
     "intent": "buy",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P01",
     "term_id": "T12",
     "term": "how to remove rubber smell steel bottle",
     "clicks": "36",
     "spend_usd": "18.00",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL06"
    },
    {
     "product_id": "P01",
     "term_id": "T13",
     "term": "bottle brush for narrow neck flask",
     "clicks": "44",
     "spend_usd": "15.40",
     "orders": "1",
     "revenue_usd": "24.95",
     "intent": "accessory",
     "cluster_id": "CL04"
    },
    {
     "product_id": "P01",
     "term_id": "T14",
     "term": "spare twist cap 750ml flask",
     "clicks": "39",
     "spend_usd": "17.55",
     "orders": "1",
     "revenue_usd": "24.95",
     "intent": "accessory",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "term_id": "T15",
     "term": "giftable insulated steel bottle",
     "clicks": "130",
     "spend_usd": "58.50",
     "orders": "11",
     "revenue_usd": "274.45",
     "intent": "buy",
     "cluster_id": "CL03"
    },
    {
     "product_id": "P01",
     "term_id": "T16",
     "term": "dishwasher safe stainless water bottle",
     "clicks": "115",
     "spend_usd": "51.75",
     "orders": "6",
     "revenue_usd": "149.70",
     "intent": "compare",
     "cluster_id": "CL04"
    },
    {
     "product_id": "P01",
     "term_id": "T17",
     "term": "commuter coffee thermos no spill",
     "clicks": "205",
     "spend_usd": "92.25",
     "orders": "14",
     "revenue_usd": "349.30",
     "intent": "buy",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P01",
     "term_id": "T18",
     "term": "camping steel bottle loop handle",
     "clicks": "175",
     "spend_usd": "78.75",
     "orders": "15",
     "revenue_usd": "374.25",
     "intent": "buy",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P01",
     "term_id": "T19",
     "term": "best 25 dollar insulated bottle",
     "clicks": "160",
     "spend_usd": "64.00",
     "orders": "13",
     "revenue_usd": "324.35",
     "intent": "compare",
     "cluster_id": "CL09"
    },
    {
     "product_id": "P01",
     "term_id": "T20",
     "term": "carabiner clip for water bottle loop",
     "clicks": "32",
     "spend_usd": "11.20",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "accessory",
     "cluster_id": "CL02"
    }
   ]
  },
  {
   "id": "P02",
   "name": "LumaNest GlowArc Mini",
   "kind": "LED desk lamp",
   "price": 39.99,
   "reviews": [
    {
     "product_id": "P02",
     "review_id": "R101",
     "date": "2026-11-02",
     "rating": "2",
     "title": "Starts flickering after an hour",
     "body": "The lamp looks sleek, but it begins to flicker rapidly whenever I leave it on high brightness for more than an hour. Really disappointing performance for daily study sessions.",
     "cluster_id": "CL05"
    },
    {
     "product_id": "P02",
     "review_id": "R102",
     "date": "2026-11-04",
     "rating": "5",
     "title": "Perfect warm light for reading",
     "body": "Absolutely love the compact design and the soft warm light modes. It brightens up my nightstand without straining my eyes.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P02",
     "review_id": "R103",
     "date": "2026-11-06",
     "rating": "1",
     "title": "Terrible battery life",
     "body": "The battery dies in under 45 minutes even on the lowest dimmer setting. I constantly have to keep it plugged into the wall charger.",
     "cluster_id": "CL05"
    },
    {
     "product_id": "P02",
     "review_id": "R104",
     "date": "2026-11-09",
     "rating": "2",
     "title": "Loose hinge joint",
     "body": "The flexible neck became wobbly after just three days of light adjustment. It will not hold its position anymore.",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P02",
     "review_id": "R105",
     "date": "2026-11-11",
     "rating": "3",
     "title": "Confusing touch controls",
     "body": "The manual doesn't clearly explain how to tap to switch color temperatures versus holding to dim. I spent twenty minutes trying to figure out the simple timer mode.",
     "cluster_id": "CL04"
    },
    {
     "product_id": "P02",
     "review_id": "R106",
     "date": "2026-11-14",
     "rating": "5",
     "title": "Sleek and very bright",
     "body": "The GlowArc Mini exceeds my expectations with its stylish minimalist aesthetic and crisp illumination. Fits perfectly on a small dorm desk.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P02",
     "review_id": "R107",
     "date": "2026-11-16",
     "rating": "1",
     "title": "Dims down automatically",
     "body": "After about fifteen minutes of use, the light level automatically drops to half brightness. Charging it fully overnight didn't fix this dimming issue.",
     "cluster_id": "CL05"
    },
    {
     "product_id": "P02",
     "review_id": "R108",
     "date": "2026-11-18",
     "rating": "3",
     "title": "A bit pricey for plastic",
     "body": "It works okay, but forty bucks feels steep for a light made mostly of lightweight plastic. You can find better metal alternatives at this price point.",
     "cluster_id": "CL09"
    },
    {
     "product_id": "P02",
     "review_id": "R109",
     "date": "2026-11-20",
     "rating": "2",
     "title": "Power button stuck",
     "body": "The capacitive touch power button stopped responding consistently after a week. Sometimes I have to tap it five times just to turn it off.",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P02",
     "review_id": "R110",
     "date": "2026-11-22",
     "rating": "5",
     "title": "Fantastic compact lamp",
     "body": "Great build quality and very portable light output. Highly recommended for anyone needing a neat desk setup!",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P02",
     "review_id": "R111",
     "date": "2026-11-25",
     "rating": "2",
     "title": "Unclear setup instructions",
     "body": "The included diagram is tiny and does not explain the indicator light colors during charging. I had to look online to see if red meant fully charged or low battery.",
     "cluster_id": "CL04"
    },
    {
     "product_id": "P02",
     "review_id": "R112",
     "date": "2026-11-28",
     "rating": "2",
     "title": "Noticeable buzzing and flicker",
     "body": "Whenever I use the medium brightness setting, there is an annoying buzzing sound accompanied by light micro-flickering. It causes noticeable eye strain after prolonged use.",
     "cluster_id": "CL05"
    },
    {
     "product_id": "P02",
     "review_id": "R113",
     "date": "2026-12-01",
     "rating": "4",
     "title": "Decent lamp but slightly overpriced",
     "body": "Works well overall and looks nice, though $40 is a little high for its feature set. Catch it on sale if you can.",
     "cluster_id": "CL09"
    },
    {
     "product_id": "P02",
     "review_id": "R114",
     "date": "2026-12-03",
     "rating": "1",
     "title": "Base port broke",
     "body": "The USB-C charging port inside the base pushed in and broke off on the second day of use. Poor build quality around the power jack.",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P02",
     "review_id": "R115",
     "date": "2026-12-05",
     "rating": "5",
     "title": "Excellent illumination",
     "body": "Super easy to use, lightweight, and bright enough for detailed craft work. The color temperature settings are spot on!",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P02",
     "review_id": "R116",
     "date": "2026-12-07",
     "rating": "1",
     "title": "Battery doesn't hold charge",
     "body": "Fully charged it overnight, but it ran out of power in less than an hour while on my desk. Extremely disappointing performance from LumaNest.",
     "cluster_id": "CL05"
    },
    {
     "product_id": "P02",
     "review_id": "R117",
     "date": "2026-12-10",
     "rating": "2",
     "title": "Cheap feeling for $40",
     "body": "I expected higher quality materials for $39.99, but it feels like a ten dollar budget lamp. Not a good value for the money.",
     "cluster_id": "CL09"
    },
    {
     "product_id": "P02",
     "review_id": "R118",
     "date": "2026-12-12",
     "rating": "3",
     "title": "Vague user guide",
     "body": "The tiny instruction pamphlet omits how to reset the smart touch sensor when it freezes up. Better documentation is definitely needed.",
     "cluster_id": "CL04"
    },
    {
     "product_id": "P02",
     "review_id": "R119",
     "date": "2026-12-15",
     "rating": "5",
     "title": "Loves the warm glow!",
     "body": "This glow arc lamp is fantastic for evening reading sessions without waking up my partner. Sleek design and great light output!",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P02",
     "review_id": "R120",
     "date": "2026-12-18",
     "rating": "2",
     "title": "Annoying light flickering",
     "body": "The LED panel continuously flickers when plugged into power while running. It makes working on a computer very distracting.",
     "cluster_id": "CL05"
    },
    {
     "product_id": "P02",
     "review_id": "R121",
     "date": "2026-12-20",
     "rating": "2",
     "title": "Unstable base",
     "body": "The lamp base is too light and tilts over easily whenever you adjust the lamp arm. Needs a heavier counterweight inside.",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P02",
     "review_id": "R122",
     "date": "2026-12-22",
     "rating": "5",
     "title": "Great value on sale",
     "body": "At this price point, the sleek design and multiple brightness levels make it worth every penny. Very satisfied with this purchase.",
     "cluster_id": "CL09"
    },
    {
     "product_id": "P02",
     "review_id": "R123",
     "date": "2026-12-24",
     "rating": "3",
     "title": "Had to figure out settings myself",
     "body": "The user manual didn't clarify how to change between the three color modes. Once I figured out double-tapping controls it, it was fine.",
     "cluster_id": "CL04"
    },
    {
     "product_id": "P02",
     "review_id": "R124",
     "date": "2026-12-27",
     "rating": "1",
     "title": "Rapid discharge issue",
     "body": "The runtime drops drastically after a few battery charge cycles, lasting barely 30 minutes now. The LED also dims significantly as the battery drains.",
     "cluster_id": "CL05"
    },
    {
     "product_id": "P02",
     "review_id": "R125",
     "date": "2026-12-29",
     "rating": "5",
     "title": "Elegant addition to my desk",
     "body": "Beautiful modern look, great dimming control, and takes up minimal space on my crowded work desk. Couldn't be happier!",
     "cluster_id": "CL10"
    }
   ],
   "returns": [
    {
     "product_id": "P02",
     "reason_id": "RR11",
     "reason_text": "Lamp base wobbles after one week",
     "count": "4",
     "refund_total_usd": "159.96",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P02",
     "reason_id": "RR12",
     "reason_text": "Box arrived crushed",
     "count": "3",
     "refund_total_usd": "119.97",
     "cluster_id": "CL03"
    },
    {
     "product_id": "P02",
     "reason_id": "RR13",
     "reason_text": "Battery fails to hold charge",
     "count": "14",
     "refund_total_usd": "559.86",
     "cluster_id": "CL05"
    },
    {
     "product_id": "P02",
     "reason_id": "RR14",
     "reason_text": "Light flickers during use",
     "count": "13",
     "refund_total_usd": "519.87",
     "cluster_id": "CL05"
    },
    {
     "product_id": "P02",
     "reason_id": "RR15",
     "reason_text": "Chemical smell from plastic",
     "count": "5",
     "refund_total_usd": "199.95",
     "cluster_id": "CL06"
    },
    {
     "product_id": "P02",
     "reason_id": "RR16",
     "reason_text": "Does not fit small desks as expected",
     "count": "4",
     "refund_total_usd": "159.96",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P02",
     "reason_id": "RR17",
     "reason_text": "Power cord too short for workspace",
     "count": "6",
     "refund_total_usd": "239.94",
     "cluster_id": "CL07"
    },
    {
     "product_id": "P02",
     "reason_id": "RR18",
     "reason_text": "Arrived three days later than promised",
     "count": "3",
     "refund_total_usd": "119.97",
     "cluster_id": "CL08"
    },
    {
     "product_id": "P02",
     "reason_id": "RR19",
     "reason_text": "Too expensive for the build quality",
     "count": "4",
     "refund_total_usd": "159.96",
     "cluster_id": "CL09"
    },
    {
     "product_id": "P02",
     "reason_id": "RR20",
     "reason_text": "Setup manual missing steps",
     "count": "5",
     "refund_total_usd": "199.95",
     "cluster_id": "CL04"
    }
   ],
   "terms": [
    {
     "product_id": "P02",
     "term_id": "T21",
     "term": "glowarc mini desk lamp",
     "clicks": "145",
     "spend_usd": "52.30",
     "orders": "12",
     "revenue_usd": "479.88",
     "intent": "buy",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P02",
     "term_id": "T22",
     "term": "lumanest led lamp battery life",
     "clicks": "88",
     "spend_usd": "34.10",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL05"
    },
    {
     "product_id": "P02",
     "term_id": "T23",
     "term": "rechargeable desk lamp battery draining fast",
     "clicks": "112",
     "spend_usd": "45.60",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL05"
    },
    {
     "product_id": "P02",
     "term_id": "T24",
     "term": "glowarc mini won't hold charge",
     "clicks": "95",
     "spend_usd": "41.20",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL05"
    },
    {
     "product_id": "P02",
     "term_id": "T25",
     "term": "portable led desk lamp",
     "clicks": "210",
     "spend_usd": "85.40",
     "orders": "15",
     "revenue_usd": "599.85",
     "intent": "buy",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P02",
     "term_id": "T26",
     "term": "glowarc mini vs slimdesk lamp",
     "clicks": "64",
     "spend_usd": "22.50",
     "orders": "3",
     "revenue_usd": "119.97",
     "intent": "compare",
     "cluster_id": "CL09"
    },
    {
     "product_id": "P02",
     "term_id": "T27",
     "term": "replacement USB C cord for lumanest glowarc",
     "clicks": "42",
     "spend_usd": "15.80",
     "orders": "2",
     "revenue_usd": "79.98",
     "intent": "accessory",
     "cluster_id": "CL07"
    },
    {
     "product_id": "P02",
     "term_id": "T28",
     "term": "small desk lamp dimensions",
     "clicks": "78",
     "spend_usd": "28.90",
     "orders": "1",
     "revenue_usd": "39.99",
     "intent": "compare",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P02",
     "term_id": "T29",
     "term": "lumanest lamp flickering issue",
     "clicks": "53",
     "spend_usd": "19.40",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL05"
    },
    {
     "product_id": "P02",
     "term_id": "T30",
     "term": "clamp mount adapter for glowarc mini",
     "clicks": "35",
     "spend_usd": "12.10",
     "orders": "1",
     "revenue_usd": "39.99",
     "intent": "accessory",
     "cluster_id": "CL07"
    },
    {
     "product_id": "P02",
     "term_id": "T31",
     "term": "best budget LED study lamp under 40",
     "clicks": "180",
     "spend_usd": "68.20",
     "orders": "9",
     "revenue_usd": "359.91",
     "intent": "compare",
     "cluster_id": "CL09"
    },
    {
     "product_id": "P02",
     "term_id": "T32",
     "term": "buy lumanest glowarc mini",
     "clicks": "130",
     "spend_usd": "48.00",
     "orders": "10",
     "revenue_usd": "399.90",
     "intent": "buy",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P02",
     "term_id": "T33",
     "term": "glowarc mini desk lamp arm loose",
     "clicks": "41",
     "spend_usd": "16.50",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P02",
     "term_id": "T34",
     "term": "how to turn on lumanest glowarc touch control",
     "clicks": "62",
     "spend_usd": "21.00",
     "orders": "1",
     "revenue_usd": "39.99",
     "intent": "problem",
     "cluster_id": "CL04"
    },
    {
     "product_id": "P02",
     "term_id": "T35",
     "term": "travel case for lumanest glowarc mini",
     "clicks": "29",
     "spend_usd": "9.50",
     "orders": "2",
     "revenue_usd": "79.98",
     "intent": "accessory",
     "cluster_id": "CL07"
    },
    {
     "product_id": "P02",
     "term_id": "T36",
     "term": "lumanest desk lamp chemical plastic smell",
     "clicks": "38",
     "spend_usd": "14.20",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL06"
    },
    {
     "product_id": "P02",
     "term_id": "T37",
     "term": "cheap dimmable desk light comparison",
     "clicks": "95",
     "spend_usd": "35.40",
     "orders": "4",
     "revenue_usd": "159.96",
     "intent": "compare",
     "cluster_id": "CL09"
    },
    {
     "product_id": "P02",
     "term_id": "T38",
     "term": "glowarc mini broken box on arrival",
     "clicks": "18",
     "spend_usd": "7.30",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL03"
    },
    {
     "product_id": "P02",
     "term_id": "T39",
     "term": "lumanest glowarc mini fast delivery",
     "clicks": "50",
     "spend_usd": "18.50",
     "orders": "5",
     "revenue_usd": "199.95",
     "intent": "buy",
     "cluster_id": "CL08"
    },
    {
     "product_id": "P02",
     "term_id": "T40",
     "term": "cordless led desk lamp high brightness",
     "clicks": "165",
     "spend_usd": "60.10",
     "orders": "8",
     "revenue_usd": "319.92",
     "intent": "buy",
     "cluster_id": "CL10"
    }
   ]
  },
  {
   "id": "P03",
   "name": "PawKind ShedEase Pro",
   "kind": "Silicone pet grooming brush",
   "price": 16.95,
   "reviews": [
    {
     "product_id": "P03",
     "review_id": "R201",
     "date": "2026-11-02",
     "rating": "5",
     "title": "Golden retriever approved",
     "body": "Picks up an amazing amount of loose fur from my golden retriever. The silicone is soft and he actually sits still for grooming now.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P03",
     "review_id": "R202",
     "date": "2026-11-04",
     "rating": "2",
     "title": "Much too large for cats",
     "body": "This brush head is far too wide to comfortably brush my domestic shorthair cat. It might work for a large dog, but it is useless for smaller pets.",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "review_id": "R203",
     "date": "2026-11-06",
     "rating": "3",
     "title": "Pungent smell out of box",
     "body": "Has a very strong chemical rubber smell right out of the plastic wrapper. It works alright on my spaniel, but I had to soak it in soapy water first.",
     "cluster_id": "CL06"
    },
    {
     "product_id": "P03",
     "review_id": "R204",
     "date": "2026-11-08",
     "rating": "2",
     "title": "Too small for big dogs",
     "body": "The surface area is tiny and takes forever on my 85-pound German Shepherd. We need a much larger pad size for heavy-shedding breeds.",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "review_id": "R205",
     "date": "2026-11-11",
     "rating": "5",
     "title": "Great for short coats",
     "body": "Works wonders on our beagle during bath time. Loosens all the dead undercoat and rinses clean very easily.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P03",
     "review_id": "R206",
     "date": "2026-11-13",
     "rating": "2",
     "title": "Strap snapped quickly",
     "body": "The rear hand strap tore right at the seam on our third brushing session. The silicone itself is gentle, but the hardware is poorly molded.",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P03",
     "review_id": "R207",
     "date": "2026-11-15",
     "rating": "3",
     "title": "Slips off small hands",
     "body": "The palm grip is too loose and kept sliding off my hand while brushing my terrier. Needs an adjustable strap option.",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "review_id": "R208",
     "date": "2026-11-18",
     "rating": "3",
     "title": "Hard to remove fur",
     "body": "The packaging had zero instructions on how to peel the accumulated hair out. It took me ten minutes picking fur from between the nubs with a comb.",
     "cluster_id": "CL04"
    },
    {
     "product_id": "P03",
     "review_id": "R209",
     "date": "2026-11-20",
     "rating": "4",
     "title": "Helpful bath brush",
     "body": "Really helps work shampoo down to the skin on my Labrador. My only minor gripe is that fur sticks stubbornly to the sides.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P03",
     "review_id": "R210",
     "date": "2026-11-22",
     "rating": "1",
     "title": "Huge on toy breeds",
     "body": "Completely dwarfs my five-pound Yorkie and scares him because it is so bulky. Definitely not sized appropriately for toy dogs.",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "review_id": "R211",
     "date": "2026-11-24",
     "rating": "2",
     "title": "Package arrived squashed",
     "body": "The retail box was completely crushed flat inside the mailer bag. Luckily the silicone brush bounced back, but it looked terrible as a gift.",
     "cluster_id": "CL03"
    },
    {
     "product_id": "P03",
     "review_id": "R212",
     "date": "2026-11-26",
     "rating": "2",
     "title": "Tiny pad for giant breed",
     "body": "Brushing my 110-pound Bernese mountain dog felt endless because the brush covers almost no ground. This is meant for medium pets at best.",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "review_id": "R213",
     "date": "2026-11-28",
     "rating": "3",
     "title": "Overpriced piece of rubber",
     "body": "It removes some hair from my pug, but seventeen dollars feels steep for a basic slab of molded silicone.",
     "cluster_id": "CL09"
    },
    {
     "product_id": "P03",
     "review_id": "R214",
     "date": "2026-11-30",
     "rating": "5",
     "title": "Miracle worker on cat",
     "body": "I was skeptical, but this deshedded my indoor cat in five minutes flat. She started purring the moment the silicone touched her back.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P03",
     "review_id": "R215",
     "date": "2026-12-02",
     "rating": "1",
     "title": "Teeth tore off",
     "body": "Several of the outer silicone teeth snapped off while working through minor tangles on my collie. Durability is extremely poor.",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P03",
     "review_id": "R216",
     "date": "2026-12-04",
     "rating": "3",
     "title": "Too tight for large hands",
     "body": "The grip band is tiny and cuts off circulation to my fingers after a few minutes of brushing our boxer. Sizing needs work.",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "review_id": "R217",
     "date": "2026-12-06",
     "rating": "4",
     "title": "Gentle on sensitive skin",
     "body": "My rescue pitbull has sensitive skin and hates wire brushes, but this soft pad does not irritate him at all. Collects a good amount of dander.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P03",
     "review_id": "R218",
     "date": "2026-12-08",
     "rating": "2",
     "title": "Sharp molding seams",
     "body": "The edges of the brush have sharp flashing lines from the mold that scratched my rabbit's flank. Had to trim the excess silicone myself.",
     "cluster_id": "CL06"
    },
    {
     "product_id": "P03",
     "review_id": "R219",
     "date": "2026-12-10",
     "rating": "2",
     "title": "Awkward shape for cats",
     "body": "The rigid oval design cannot contour around my cat's chin, neck, or slender legs. It is simply too bulky for feline grooming.",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "review_id": "R220",
     "date": "2026-12-12",
     "rating": "5",
     "title": "Husky hair magnet",
     "body": "Pulls out massive tufts of undercoat during blowing season on our husky. Much gentler than metal rakes and leaves a glossy finish.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P03",
     "review_id": "R221",
     "date": "2026-12-14",
     "rating": "2",
     "title": "No cleaning directions",
     "body": "There were no clear cleaning instructions included, and running water does not dislodge the hair from the dense teeth. Quite frustrating to maintain.",
     "cluster_id": "CL04"
    },
    {
     "product_id": "P03",
     "review_id": "R222",
     "date": "2026-12-16",
     "rating": "2",
     "title": "Way too small for Mastiff",
     "body": "Looks like a miniature toy against my English Mastiff. Brushing his back requires hundreds of passes because the pad is so compact.",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "review_id": "R223",
     "date": "2026-12-17",
     "rating": "5",
     "title": "Corgi shedding controlled",
     "body": "A total lifesaver for corgi glitter season. Takes out heaps of hair every morning without pulling on his sensitive rear haunches.",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P03",
     "review_id": "R224",
     "date": "2026-12-19",
     "rating": "3",
     "title": "Bristles bent after warm wash",
     "body": "Rinsed it with warm tap water as instructed and several outer rows warped permanently. Still usable on my hound, but feels flimsy.",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P03",
     "review_id": "R225",
     "date": "2026-12-20",
     "rating": "4",
     "title": "Solid everyday deshedder",
     "body": "Leaves my Australian Shepherd's coat sleek and shiny after daily brushing. Easy to grip and the dog enjoys the gentle massage.",
     "cluster_id": "CL10"
    }
   ],
   "returns": [
    {
     "product_id": "P03",
     "reason_id": "RR21",
     "reason_text": "Brush head too small for large breed dogs",
     "count": "9",
     "refund_total_usd": "152.55",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "reason_id": "RR22",
     "reason_text": "Too bulky and wide for brushing cats",
     "count": "8",
     "refund_total_usd": "135.60",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "reason_id": "RR23",
     "reason_text": "Overall dimensions smaller than expected",
     "count": "5",
     "refund_total_usd": "84.75",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "reason_id": "RR24",
     "reason_text": "Silicone bristles tore during first grooming",
     "count": "6",
     "refund_total_usd": "101.70",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P03",
     "reason_id": "RR25",
     "reason_text": "Adjustable hand strap snapped off",
     "count": "4",
     "refund_total_usd": "67.80",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P03",
     "reason_id": "RR26",
     "reason_text": "Strong chemical rubber odor out of box",
     "count": "5",
     "refund_total_usd": "84.75",
     "cluster_id": "CL06"
    },
    {
     "product_id": "P03",
     "reason_id": "RR27",
     "reason_text": "No instructions on how to clean out trapped fur",
     "count": "5",
     "refund_total_usd": "84.75",
     "cluster_id": "CL04"
    },
    {
     "product_id": "P03",
     "reason_id": "RR28",
     "reason_text": "Retail packaging box arrived badly crushed",
     "count": "4",
     "refund_total_usd": "67.80",
     "cluster_id": "CL03"
    },
    {
     "product_id": "P03",
     "reason_id": "RR29",
     "reason_text": "Material feels too cheap to justify price",
     "count": "5",
     "refund_total_usd": "84.75",
     "cluster_id": "CL09"
    },
    {
     "product_id": "P03",
     "reason_id": "RR30",
     "reason_text": "Received blue brush instead of green ordered",
     "count": "4",
     "refund_total_usd": "67.80",
     "cluster_id": "CL08"
    }
   ],
   "terms": [
    {
     "product_id": "P03",
     "term_id": "T41",
     "term": "pawkind shedease pro silicone brush",
     "clicks": "120",
     "spend_usd": "54.00",
     "orders": "12",
     "revenue_usd": "203.40",
     "intent": "buy",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P03",
     "term_id": "T42",
     "term": "best silicone pet brush for shedding",
     "clicks": "85",
     "spend_usd": "40.80",
     "orders": "8",
     "revenue_usd": "135.60",
     "intent": "buy",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P03",
     "term_id": "T43",
     "term": "pawkind shedease vs furminator price",
     "clicks": "64",
     "spend_usd": "26.88",
     "orders": "4",
     "revenue_usd": "67.80",
     "intent": "compare",
     "cluster_id": "CL09"
    },
    {
     "product_id": "P03",
     "term_id": "T44",
     "term": "brush too small for large dog",
     "clicks": "92",
     "spend_usd": "41.40",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "term_id": "T45",
     "term": "grooming brush size for cat too big",
     "clicks": "78",
     "spend_usd": "31.20",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "term_id": "T46",
     "term": "palm brush too big for kitten",
     "clicks": "65",
     "spend_usd": "24.70",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "term_id": "T47",
     "term": "shedease pro dimensions small dog",
     "clicks": "84",
     "spend_usd": "36.96",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "term_id": "T48",
     "term": "silicone brush replacement strap",
     "clicks": "35",
     "spend_usd": "12.25",
     "orders": "2",
     "revenue_usd": "33.90",
     "intent": "accessory",
     "cluster_id": "CL07"
    },
    {
     "product_id": "P03",
     "term_id": "T49",
     "term": "pet grooming brush travel storage pouch",
     "clicks": "42",
     "spend_usd": "13.44",
     "orders": "1",
     "revenue_usd": "16.95",
     "intent": "accessory",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P03",
     "term_id": "T50",
     "term": "shedease pro lint roller attachment",
     "clicks": "50",
     "spend_usd": "18.00",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "accessory",
     "cluster_id": "CL07"
    },
    {
     "product_id": "P03",
     "term_id": "T51",
     "term": "gentle silicone deshedding tool dog",
     "clicks": "110",
     "spend_usd": "55.00",
     "orders": "11",
     "revenue_usd": "186.45",
     "intent": "buy",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P03",
     "term_id": "T52",
     "term": "shedease pro reviews pet hair remover",
     "clicks": "70",
     "spend_usd": "32.20",
     "orders": "6",
     "revenue_usd": "101.70",
     "intent": "compare",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P03",
     "term_id": "T53",
     "term": "cheap silicone grooming brush under 20",
     "clicks": "95",
     "spend_usd": "32.30",
     "orders": "7",
     "revenue_usd": "118.65",
     "intent": "buy",
     "cluster_id": "CL09"
    },
    {
     "product_id": "P03",
     "term_id": "T54",
     "term": "silicone pet brush chemical smell washing",
     "clicks": "40",
     "spend_usd": "14.00",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL06"
    },
    {
     "product_id": "P03",
     "term_id": "T55",
     "term": "shedease pro regular vs large size comparison",
     "clicks": "58",
     "spend_usd": "26.10",
     "orders": "3",
     "revenue_usd": "50.85",
     "intent": "compare",
     "cluster_id": "CL01"
    },
    {
     "product_id": "P03",
     "term_id": "T56",
     "term": "buy pawkind shedease pro online",
     "clicks": "130",
     "spend_usd": "67.60",
     "orders": "15",
     "revenue_usd": "254.25",
     "intent": "buy",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P03",
     "term_id": "T57",
     "term": "silicone bristles bending shedding brush",
     "clicks": "45",
     "spend_usd": "17.10",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL02"
    },
    {
     "product_id": "P03",
     "term_id": "T58",
     "term": "pawkind vs rubber curry comb value",
     "clicks": "52",
     "spend_usd": "21.32",
     "orders": "3",
     "revenue_usd": "50.85",
     "intent": "compare",
     "cluster_id": "CL09"
    },
    {
     "product_id": "P03",
     "term_id": "T59",
     "term": "soft silicone brush for sensitive skin dogs",
     "clicks": "88",
     "spend_usd": "41.36",
     "orders": "9",
     "revenue_usd": "152.55",
     "intent": "buy",
     "cluster_id": "CL10"
    },
    {
     "product_id": "P03",
     "term_id": "T60",
     "term": "dog brush too bulky for small hands",
     "clicks": "62",
     "spend_usd": "26.04",
     "orders": "0",
     "revenue_usd": "0.00",
     "intent": "problem",
     "cluster_id": "CL01"
    }
   ]
  }
 ]
};
