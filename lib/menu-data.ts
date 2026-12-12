export type DietaryTag = "Veg" | "Eggless" | "Vegan Option" | "Chef Special";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  tags: DietaryTag[];
  featured?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "specialty-coffee",
    title: "Specialty Coffee",
    subtitle:
      "Small-batch 100% Arabica espresso pulled fresh with precision milk texturing and single-origin clarity.",
    items: [
      {
        id: "perch-signature-latte",
        name: "Perch Signature Sea-Salt Caramel Latte",
        description:
          "Double ristretto espresso layered with steamed milk, house-made caramel, and a delicate sea-salt foam.",
        price: "₹210",
        tags: ["Veg", "Eggless", "Chef Special"],
        featured: true,
      },
      {
        id: "classic-flat-white",
        name: "Artisanal Flat White",
        description:
          "Velvety micro-foam poured over a bold double espresso shot for a rich, balanced roast profile.",
        price: "₹180",
        tags: ["Veg", "Eggless"],
      },
      {
        id: "hazelnut-cappuccino",
        name: "Roasted Hazelnut Cappuccino",
        description:
          "Creamy espresso cappuccino infused with toasted Piedmont hazelnut and dusted with dark cocoa.",
        price: "₹195",
        tags: ["Veg", "Eggless"],
      },
      {
        id: "pour-over-v60",
        name: "Single-Origin V60 Pour Over",
        description:
          "Hand-brewed Chikmagalur estate Arabica highlighting bright citrus, floral honey, and clean cacao notes.",
        price: "₹190",
        tags: ["Veg", "Eggless", "Vegan Option"],
      },
      {
        id: "spanish-condensed-latte",
        name: "Spanish Velvet Latte",
        description:
          "Silky textured milk sweetened gently with caramelized condensed milk and a double shot of house roast.",
        price: "₹220",
        tags: ["Veg", "Eggless"],
      },
    ],
  },
  {
    id: "cold-brews",
    title: "Cold Brews & Iced Craft",
    subtitle:
      "Slow-steeped for 18 hours and whipped iced creations built for warm Lucknow afternoons.",
    items: [
      {
        id: "whipped-iced-espresso",
        name: "Perch Whipped Cloud Iced Coffee",
        description:
          "Our signature aerofoamed espresso crown floating over chilled milk and crystal ice.",
        price: "₹215",
        tags: ["Veg", "Eggless", "Chef Special"],
        featured: true,
      },
      {
        id: "18hr-classic-cold-brew",
        name: "18-Hour Classic Cold Brew",
        description:
          "Coarse-ground estate beans steeped in cold filtered water for smooth chocolatey depth and zero bitterness.",
        price: "₹195",
        tags: ["Veg", "Eggless", "Vegan Option"],
      },
      {
        id: "cranberry-espresso-tonic",
        name: "Cranberry Espresso Tonic",
        description:
          "Chilled botanical tonic water layered with tart cranberry reduction and a bright double espresso float.",
        price: "₹225",
        tags: ["Veg", "Eggless", "Vegan Option"],
      },
      {
        id: "vietnamese-iced-brew",
        name: "Saigon Iced Phin Brew",
        description:
          "Slow-dripped dark roast poured over ice and rich condensed milk for a bold, sweet kick.",
        price: "₹210",
        tags: ["Veg", "Eggless"],
      },
    ],
  },
  {
    id: "all-day-breakfast",
    title: "All-Day Breakfast",
    subtitle:
      "Wholesome, comforting plates served fresh from 11:00 AM till closing — ideal for solo work mornings or brunches.",
    items: [
      {
        id: "avocado-chili-toast",
        name: "Smashed Avocado & Chilli Sourdough",
        description:
          "Toasted artisanal sourdough topped with creamy lime-seasoned avocado, microgreens, and toasted sesame.",
        price: "₹290",
        tags: ["Veg", "Eggless", "Vegan Option", "Chef Special"],
        featured: true,
      },
      {
        id: "truffle-mushroom-brioche",
        name: "Creamy Herb Mushroom Brioche Melt",
        description:
          "Sautéed button mushrooms in garlic thyme cream folded over warm grilled brioche with aged cheddar.",
        price: "₹265",
        tags: ["Veg", "Eggless"],
      },
      {
        id: "classic-pancake-stack",
        name: "Maple & Berry Eggless Pancake Stack",
        description:
          "Three fluffy buttermilk-style eggless pancakes finished with whipped butter, seasonal berries, and maple syrup.",
        price: "₹245",
        tags: ["Veg", "Eggless"],
      },
      {
        id: "mediterranean-breakfast-bowl",
        name: "Mediterranean Hummus & Pita Platter",
        description:
          "Velvety roasted-garlic hummus, warm house pita, falafel bites, pickled veggies, and olive oil drizzle.",
        price: "₹275",
        tags: ["Veg", "Eggless", "Vegan Option"],
      },
    ],
  },
  {
    id: "artisanal-bites",
    title: "Wood-Fired & Artisanal Bites",
    subtitle:
      "Hand-stretched flatbreads, wok-tossed noodles, and shareable comfort plates made for Aliganj hangouts.",
    items: [
      {
        id: "wok-tossed-hakka-noodles",
        name: "Perch Wok-Tossed Street Hakka Noodles",
        description:
          "Springy artisanal noodles tossed over high flame with crunchy bell peppers, cabbage, scallions, and house soy-garlic sauce.",
        price: "₹230",
        tags: ["Veg", "Eggless", "Chef Special"],
        featured: true,
      },
      {
        id: "margherita-woodfired",
        name: "Wood-Fired Basil Margherita Flatbread",
        description:
          "48-hour fermented thin crust baked crisp with San Marzano-style tomato sauce, fresh mozzarella, and sweet basil.",
        price: "₹320",
        tags: ["Veg", "Eggless"],
      },
      {
        id: "peri-peri-paneer-panini",
        name: "Smoked Peri-Peri Paneer Panini",
        description:
          "Char-grilled cottage cheese, caramelized onions, and smoky chipotle aioli pressed in herb focaccia.",
        price: "₹260",
        tags: ["Veg", "Eggless"],
      },
      {
        id: "truffle-parmesan-fries",
        name: "Truffle & Rosemary Crispy Fries",
        description:
          "Golden hand-cut fries tossed in aromatic herb oil, cracked black pepper, and house garlic dip.",
        price: "₹185",
        tags: ["Veg", "Eggless"],
      },
    ],
  },
  {
    id: "desserts",
    title: "Artisanal Bakery & Desserts",
    subtitle:
      "Small-batch eggless bakes and decadent café desserts crafted daily to pair with your pour.",
    items: [
      {
        id: "biscoff-baked-cheesecake",
        name: "Lotus Biscoff Eggless Cheesecake",
        description:
          "Silky cream cheese bake on a spiced caramelized biscuit crust, crowned with warm Biscoff spread.",
        price: "₹255",
        tags: ["Veg", "Eggless", "Chef Special"],
        featured: true,
      },
      {
        id: "belgian-dark-brownie",
        name: "Warm Belgian Dark Chocolate Brownie",
        description:
          "Fudgy 54% dark chocolate walnut brownie served warm with a scoop of Madagascar vanilla bean gelato.",
        price: "₹210",
        tags: ["Veg", "Eggless"],
      },
      {
        id: "classic-butter-croissant",
        name: "Flaky Cultured Butter Croissant",
        description:
          "Honeycombed laminated pastry baked golden each morning — crisp shell with a tender, buttery crumb.",
        price: "₹155",
        tags: ["Veg", "Eggless"],
      },
      {
        id: "espresso-tiramisu-jar",
        name: "Perch Espresso Tiramisu Jar",
        description:
          "Eggless sponge soaked in fresh Cafe Perch espresso, layered with whipped mascarpone cream and cocoa.",
        price: "₹240",
        tags: ["Veg", "Eggless"],
      },
    ],
  },
];

export const SIGNATURE_ITEMS = MENU_CATEGORIES.flatMap((category) =>
  category.items
    .filter((item) => item.featured)
    .map((item) => ({ ...item, categoryTitle: category.title }))
);

export const TESTIMONIALS = [
  {
    id: "review-1",
    author: "Ananya Verma",
    role: "Product Designer, Aliganj",
    rating: 5,
    quote:
      "Easily the best cafe in Lucknow when you want quiet sunlit seating during the day and fairy-light garden vibes in the evening. Their whipped iced coffee is unmatched.",
  },
  {
    id: "review-2",
    author: "Rohan Srivastava",
    role: "Coffee Enthusiast, Gomti Nagar",
    rating: 5,
    quote:
      "Came for the specialty coffee in Lucknow and stayed for three hours working seamlessly. Great Wi-Fi, genuine espresso pull, and super welcoming staff near Kapda Kothi.",
  },
  {
    id: "review-3",
    author: "Meera & Kabir",
    role: "Weekend Regulars, Sector J",
    rating: 5,
    quote:
      "Our go-to hangout cafe in Aliganj Lucknow! Everything from the eggless Biscoff cheesecake to the wok-tossed Hakka noodles tastes fresh and thoughtfully plated.",
  },
];

export const HOME_FAQS = [
  {
    question: "Does Cafe Perch have free Wi-Fi and work-friendly seating?",
    answer:
      "Yes! Cafe Perch is designed as a work-friendly specialty cafe in Aliganj, Lucknow. We offer complimentary high-speed Wi-Fi, plenty of power sockets, quiet sunlit indoor tables for remote work or study, and a breezy outdoor courtyard for relaxed breaks.",
  },
  {
    question: "Are vegetarian and eggless bakery options available on the menu?",
    answer:
      "Yes, 100% of our signature bakery items, cheesecakes, brownies, and all-day café plates are vegetarian, and our entire dessert and pastry range is freshly prepared eggless, with vegan milk and plant-forward options also available on request.",
  },
  {
    question: "Is parking available near Cafe Perch in Sector J, Aliganj?",
    answer:
      "Yes, convenient two-wheeler and car street parking is available right outside our location at B-34, Sector J, Aliganj (next to Kapda Kothi), making visits effortless for solo coffee runs and group hangouts alike.",
  },
  {
    question: "How can I reserve a table or book a private hangout at Cafe Perch?",
    answer:
      "You can reserve a table instantly via WhatsApp on 078809 31148 or submit a booking request on our Contact page. We welcome group hangouts, birthday celebrations, and casual meetups daily between 11:00 AM and 11:00 PM.",
  },
];
