/* =========================================================
   COVEN – ALL CAFÉ DETAILS LIVE IN THIS ONE FILE
   Change anything here and every page updates.
   Lines marked "ADD" still need the real detail.
   ========================================================= */
const CAFE = {
  name: "Coven",
  tagline: "Specialty coffee shop & library",
  area: "Bodakdev, Ahmedabad",
  address: "Mantra Apartment, Judges Bungalow Rd, opp. Atithi Dining Hall, Bodakdev, Ahmedabad, Gujarat 380015",
  phone: "+91 83200 12722",
  whatsapp: "918320012722",                            // same as the phone number – check it is on WhatsApp
  email: "hello@coven.cafe",                           // ADD
  instagram: "covencoffee.ahm",                        // from Instagram bio – check spelling
  zomato: "https://www.zomato.com/ahmedabad",          // ADD: paste the café's Zomato link
  mapsUrl: "https://maps.app.goo.gl/7639wMgMqNS7PrbG7",// from Instagram bio
  mapsQuery: "Coven Coffee Ahmedabad",
  rating: "",                // e.g. "4.5" from Zomato. Leave "" to hide the badge
  ratingSource: "Zomato",
  // Opening hours from Instagram: 8 AM – 8 PM, closed on Mondays. 0 = Sunday … 6 = Saturday. null = closed
  hours: {
    0: ["08:00", "20:00"], 1: null, 2: ["08:00", "20:00"],
    3: ["08:00", "20:00"], 4: ["08:00", "20:00"], 5: ["08:00", "20:00"], 6: ["08:00", "20:00"],
  },
  altMilk: "Oat, Almond, Macadamia: +₹130",
};

/* Category order and labels used on the menu page */
const CATEGORIES = {
  creations: "Coven's Creations",
  classics:  "Classics",
  slowbar:   "Slow Bar",
  matcha:    "Matcha",
  hojicha:   "Hojicha",
  chocolate: "Hot Chocolate",
  refreshers:"Iced Tea & Sparkling",
  bakes:     "Bakes",
};

/* The real Coven menu (prices in ₹, taxes not included).
   photo: add a real photo of the drink, e.g. photo: "images/rose-pistachio.jpg" – it replaces the drawing on its card.
   temp: "hot" | "iced" | "both" | "food"
   sig: true = marked ✦ on the printed menu
   taste (used by the drink finder): "strong" | "sweet" | "fruity" */
const MENU = [
  // Coven's Creations – hot
  { name: "Banana Bread Latte",            cat: "creations", price: "275", temp: "hot",  taste: "sweet" },
  { name: "Rose Pistachio Latte",          cat: "creations", price: "275", temp: "hot",  taste: "sweet", sig: true },
  { name: "Dirty Earl Grey Latte",         cat: "creations", price: "275", temp: "hot",  taste: "strong" },
  { name: "Coconut Pandan Latte",          cat: "creations", price: "275", temp: "hot",  taste: "sweet", sig: true },
  { name: "Caramel Almond Praline Latte",  cat: "creations", price: "275", temp: "hot",  taste: "sweet" },
  { name: "Vanilla Brown Sugar Latte",     cat: "creations", price: "275", temp: "hot",  taste: "sweet" },
  { name: "Coconut Mocha",                 cat: "creations", price: "300", temp: "hot",  taste: "sweet", sig: true },
  // Coven's Creations – iced
  { name: "Coconut Pandan Iced Latte",     cat: "creations", price: "275", temp: "iced", taste: "sweet", sig: true, photo: "images/drinks-pandan.jpg" },
  { name: "Earl Grey Iced Latte",          cat: "creations", price: "275", temp: "iced", taste: "strong" },
  { name: "Coven's Coconut Kaffir Espresso", cat: "creations", price: "275", temp: "iced", taste: "fruity", sig: true },
  { name: "Citrus Whip Iced Latte",        cat: "creations", price: "300", temp: "iced", taste: "fruity", photo: "images/drinks-citrus.jpg" },
  { name: "Iced Cherry Mocha",             cat: "creations", price: "300", temp: "iced", taste: "sweet" },
  { name: "Blueberry Iced Latte",          cat: "creations", price: "300", temp: "iced", taste: "fruity" },
  { name: "Raspberry Espresso Spritz",     cat: "creations", price: "300", temp: "iced", taste: "fruity" },
  { name: "Vanilla Brown Sugar Iced Latte",cat: "creations", price: "300", temp: "iced", taste: "sweet" },
  { name: "Banana Bread Iced Latte",       cat: "creations", price: "300", temp: "iced", taste: "sweet", sig: true },
  { name: "Brown Butter Iced Latte",       cat: "creations", price: "300", temp: "iced", taste: "sweet", sig: true, note: "with sea salt caramel cold foam" },
  // Classics – hot
  { name: "Espresso",          cat: "classics", price: "120", temp: "hot",  taste: "strong" },
  { name: "Americano",         cat: "classics", price: "160", temp: "hot",  taste: "strong" },
  { name: "Cortado",           cat: "classics", price: "180", temp: "hot",  taste: "strong" },
  { name: "Cappuccino",        cat: "classics", price: "200", temp: "hot",  taste: "strong" },
  { name: "Latte",             cat: "classics", price: "200", temp: "hot",  taste: "sweet" },
  { name: "Flat White",        cat: "classics", price: "200", temp: "hot",  taste: "strong" },
  { name: "Mocha",             cat: "classics", price: "250", temp: "hot",  taste: "sweet" },
  // Classics – iced
  { name: "Iced Espresso",     cat: "classics", price: "140", temp: "iced", taste: "strong" },
  { name: "Iced Americano",    cat: "classics", price: "180", temp: "iced", taste: "strong" },
  { name: "Iced Latte",        cat: "classics", price: "220", temp: "iced", taste: "sweet" },
  { name: "Iced Mocha",        cat: "classics", price: "250", temp: "iced", taste: "sweet" },
  { name: "Tonic Espresso",    cat: "classics", price: "250", temp: "iced", taste: "fruity" },
  { name: "Ginger Ale Espresso", cat: "classics", price: "250", temp: "iced", taste: "fruity" },
  // Slow bar: manual brew, flash brew, cold brew
  { name: "Hot Pourover",      cat: "slowbar", price: "275 / 375", temp: "hot",  taste: "strong", note: "Indian / International beans" },
  { name: "Iced Pourover",     cat: "slowbar", price: "300 / 425", temp: "iced", taste: "strong", note: "Indian / International beans" },
  { name: "Aeropress",         cat: "slowbar", price: "300 / 325", temp: "both", taste: "strong", note: "Hot / Iced" },
  { name: "Flash Brew Black",  cat: "slowbar", price: "220", temp: "iced", taste: "strong" },
  { name: "Flash Brew",        cat: "slowbar", price: "220", temp: "iced", taste: "strong", note: "with a splash of milk" },
  { name: "Iced Flash Brew",   cat: "slowbar", price: "220", temp: "iced", taste: "sweet",  note: "with vanilla cold foam" },
  { name: "Iced Flash Brew ",  cat: "slowbar", price: "220", temp: "iced", taste: "sweet",  note: "with caramel cold foam" },
  { name: "Cold Brew Piccante",cat: "slowbar", price: "200", temp: "iced", taste: "strong", sig: true },
  { name: "Cold Brew",         cat: "slowbar", price: "220", temp: "iced", taste: "strong" },
  { name: "Jackfruit Cold Brew Spritz", cat: "slowbar", price: "275", temp: "iced", taste: "fruity" },
  { name: "Lychee Lemon Cold Brew",     cat: "slowbar", price: "275", temp: "iced", taste: "fruity" },
  { name: "Honey Lemon Cold Brew",      cat: "slowbar", price: "275", temp: "iced", taste: "fruity" },
  // Matcha
  { name: "Hot Matcha Latte",              cat: "matcha", price: "250", temp: "hot",  taste: "strong" },
  { name: "Iced Matcha Latte",             cat: "matcha", price: "275", temp: "iced", taste: "strong" },
  { name: "Earl Grey Iced Matcha",         cat: "matcha", price: "275", temp: "iced", taste: "strong", sig: true },
  { name: "Coconut Pandan Iced Matcha Latte", cat: "matcha", price: "300", temp: "iced", taste: "sweet" },
  { name: "Banana Bread Iced Matcha Latte",   cat: "matcha", price: "300", temp: "iced", taste: "sweet" },
  { name: "Citrus Whip Matcha Latte",      cat: "matcha", price: "300", temp: "iced", taste: "fruity" },
  { name: "Strawberry Iced Matcha Latte",  cat: "matcha", price: "300", temp: "iced", taste: "fruity" },
  { name: "Blueberry Iced Matcha Latte",   cat: "matcha", price: "300", temp: "iced", taste: "fruity", sig: true },
  { name: "Raspberry Iced Matcha Soda",    cat: "matcha", price: "300", temp: "iced", taste: "fruity" },
  // Hojicha
  { name: "Hojicha Latte",                 cat: "hojicha", price: "250", temp: "hot",  taste: "strong" },
  { name: "Iced Hojicha Latte",            cat: "hojicha", price: "275", temp: "iced", taste: "strong" },
  { name: "Sesame Iced Hojicha Latte",     cat: "hojicha", price: "275", temp: "iced", taste: "sweet" },
  { name: "Earl Grey Iced Hojicha Latte",  cat: "hojicha", price: "275", temp: "iced", taste: "strong" },
  { name: "Sea Salt Caramel Iced Hojicha Latte", cat: "hojicha", price: "300", temp: "iced", taste: "sweet", sig: true },
  // Hot chocolate
  { name: "Coven's Hot Chocolate",   cat: "chocolate", price: "300", temp: "hot", taste: "sweet", sig: true },
  { name: "Caramel Hot Chocolate",   cat: "chocolate", price: "300", temp: "hot", taste: "sweet" },
  { name: "Hojicha Hot Chocolate",   cat: "chocolate", price: "300", temp: "hot", taste: "sweet" },
  { name: "Cinnamon Hot Chocolate",  cat: "chocolate", price: "300", temp: "hot", taste: "sweet" },
  // Iced tea & sparkling ades
  { name: "Lychee Lemon Iced Tea",      cat: "refreshers", price: "250", temp: "iced", taste: "fruity" },
  { name: "Passion Fruit Iced Tea",     cat: "refreshers", price: "250", temp: "iced", taste: "fruity", sig: true },
  { name: "Peach Iced Tea",             cat: "refreshers", price: "250", temp: "iced", taste: "fruity" },
  { name: "Lemon Iced Tea",             cat: "refreshers", price: "250", temp: "iced", taste: "fruity" },
  { name: "Spiced Pineapple Iced Tea",  cat: "refreshers", price: "250", temp: "iced", taste: "fruity", sig: true },
  { name: "Mixed Berries Iced Tea",     cat: "refreshers", price: "300", temp: "iced", taste: "fruity" },
  { name: "Blueberry Sparkling Ade",    cat: "refreshers", price: "275", temp: "iced", taste: "fruity" },
  { name: "Raspberry Sparkling Ade",    cat: "refreshers", price: "275", temp: "iced", taste: "fruity", sig: true },
  { name: "Strawberry Sparkling Ade",   cat: "refreshers", price: "275", temp: "iced", taste: "fruity" },
  { name: "Spicy Pineapple Sparkling Ade", cat: "refreshers", price: "275", temp: "iced", taste: "fruity" },
  { name: "London Fog",                 cat: "refreshers", price: "275 / 300", temp: "both", taste: "sweet", note: "Hot / Iced" },
  // Bakes
  { name: "Coven's Chocolate Chip Cookie",        cat: "bakes", price: "150", temp: "food", sig: true },
  { name: "Coven's Matcha Dark Chocolate Cookie", cat: "bakes", price: "150", temp: "food" },
  { name: "Croissant",                 cat: "bakes", price: "200", temp: "food" },
  { name: "Cinnamon Bun",              cat: "bakes", price: "220", temp: "food" },
  { name: "Pain au Chocolat",          cat: "bakes", price: "220", temp: "food" },
  { name: "Orange Cranberry Tea Cake", cat: "bakes", price: "250", temp: "food" },
  { name: "Marble Rocher Tea Cake",    cat: "bakes", price: "260", temp: "food" },
];

/* Gallery photos. Put the image files in the "images" folder with these names.
   Until a photo exists, an illustrated placeholder tile is shown instead. */
const GALLERY = [
  { src: "images/drinks-pandan.jpg", cat: "drinks",  caption: "Coconut Pandan Iced Latte" },
  { src: "images/library-2.jpg",     cat: "library", caption: "The fantasy shelf" },
  { src: "images/bakes-1.jpg",       cat: "bakes",   caption: "Croissant, pain au chocolat, cinnamon bun & tea cakes" },
  { src: "images/bar-espresso.jpg",  cat: "bar",     caption: "Pulling the perfect shot" },
  { src: "images/drinks-pair.jpg",   cat: "drinks",  caption: "Two is always better than one" },
  { src: "images/bar-beans.jpg",     cat: "bar",     caption: "The beans we brew, from roasters across India" },
  { src: "images/library-3.jpg",     cat: "library", caption: "Something for every reader" },
  { src: "images/drinks-citrus.jpg", cat: "drinks",  caption: "Coven's Citrus Whip Iced Latte" },
  { src: "images/bar-barista.jpg",   cat: "bar",     caption: "Steaming milk at the bar" },
  { src: "images/library-1.jpg",     cat: "library", caption: "Shelves labelled by genre" },
];

/* Reviews. ONLY paste real reviews copied from Zomato or Google, with the
   reviewer's name as shown there. Leave empty to show a "Read our reviews" button. */
const REVIEWS = [
  // { name: "Reviewer name", source: "Zomato", stars: 5, text: "Exact review text…" },
];
