/**
 * Flavor Bazzar menu data. Prices and items transcribed from the printed menu.
 * Edit prices here; the site rebuilds itself from this file.
 */
const CATEGORIES = [
  { id: 'all', label: 'All Menu' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'pizza-deals', label: 'Pizza Deals' },
  { id: 'burger-deals', label: 'Burger Deals' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'beef-burgers', label: 'Beef Burgers' },
  { id: 'rolls-wraps', label: 'Rolls & Wraps' },
  { id: 'starters', label: 'Starters' },
  { id: 'platters', label: 'Platters' },
  { id: 'pasta', label: 'Pasta' },
  { id: 'french-fries', label: 'French Fries' },
  { id: 'injected-broast', label: 'Injected Broast' },
  { id: 'sandwiches', label: 'Sandwiches' }
];

const CATEGORY_NOTES = {
  'pizza': 'Classic, Special, Stuffed Crust, Chicago-Style & Super LIMO',
  'pizza-deals': 'Value pizza combos with sides & cold drinks',
  'burger-deals': 'Single, double & family burger combos',
  'burgers': 'Extra Cheese Slice available for Rs. 100',
  'beef-burgers': 'Extra Cheese Slice available for Rs. 100',
  'rolls-wraps': 'Freshly rolled paratha rolls & Arabic grill wraps',
  'starters': 'Nuggets, wings, doner & kabab bites',
  'platters': 'Served with crispy fries & dip sauce',
  'pasta': 'Baked fresh in Regular & Large portions',
  'french-fries': 'Crispy golden fries in Regular & Large portions',
  'injected-broast': 'Spiced crispy broast & chicken pieces',
  'sandwiches': 'Grilled & toasted signature sandwiches'
};

const IMAGES = {
  pizza: 'assets/images/cat_pizza.webp',
  pizzaDeals: 'assets/images/cat_pizza_deals.webp',
  burgerDeals: 'assets/images/cat_burger_deals.webp',
  burgers: 'assets/images/cat_burgers.webp',
  beefBurgers: 'assets/images/cat_beef_burgers.webp',
  rollsWraps: 'assets/images/cat_rolls_wraps.webp',
  starters: 'assets/images/cat_starters.webp',
  platters: 'assets/images/cat_platters.webp',
  pasta: 'assets/images/cat_pasta.webp',
  fries: 'assets/images/cat_fries.webp',
  broast: 'assets/images/cat_broast.webp',
  sandwiches: 'assets/images/cat_sandwiches.webp'
};

/**
 * Complete menu accurately transcribed from the provided Flavor Bazzar menu images.
 */
const MENU_ITEMS = [
  // 1. PIZZA
  {
    id: 'pizza-chicken-tikka',
    category: 'pizza',
    name: 'Chicken Tikka Pizza',
    subtitle: 'Pizza · Classic',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 520 },
      { label: 'Medium', price: 900 },
      { label: 'Large', price: 1250 }
    ]
  },
  {
    id: 'pizza-chicken-fajita',
    category: 'pizza',
    name: 'Chicken Fajita Pizza',
    subtitle: 'Pizza · Classic',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 520 },
      { label: 'Medium', price: 900 },
      { label: 'Large', price: 1250 }
    ]
  },
  {
    id: 'pizza-bonfire',
    category: 'pizza',
    name: 'Bonfire Pizza',
    subtitle: 'Pizza · Classic',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 520 },
      { label: 'Medium', price: 900 },
      { label: 'Large', price: 1250 }
    ]
  },
  {
    id: 'pizza-bar-bq',
    category: 'pizza',
    name: 'Bar B.Q Pizza',
    subtitle: 'Pizza · Classic',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 520 },
      { label: 'Medium', price: 900 },
      { label: 'Large', price: 1250 }
    ]
  },
  {
    id: 'pizza-supreme-special',
    category: 'pizza',
    name: 'Supreme Special Pizza',
    subtitle: 'Pizza · Special',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 570 },
      { label: 'Medium', price: 1050 },
      { label: 'Large', price: 1400 }
    ]
  },
  {
    id: 'pizza-bazar-special',
    category: 'pizza',
    name: 'Bazar Special',
    subtitle: 'Pizza · Special',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 570 },
      { label: 'Medium', price: 1050 },
      { label: 'Large', price: 1400 }
    ]
  },
  {
    id: 'pizza-malai-boti',
    category: 'pizza',
    name: 'Malai Boti Pizza',
    subtitle: 'Pizza · Special',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 570 },
      { label: 'Medium', price: 1050 },
      { label: 'Large', price: 1400 }
    ]
  },
  {
    id: 'pizza-calazone',
    category: 'pizza',
    name: 'Calazone Pizza',
    subtitle: 'Pizza · Large Only',
    image: IMAGES.pizza,
    variants: [{ label: 'Large', price: 1250 }]
  },
  {
    id: 'pizza-seekh-kabab',
    category: 'pizza',
    name: 'Seekh Kabab Pizza',
    subtitle: 'Pizza · Signature',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 600 },
      { label: 'Medium', price: 1050 },
      { label: 'Large', price: 1550 }
    ]
  },
  {
    id: 'pizza-extreme',
    category: 'pizza',
    name: 'Extreme Pizza',
    subtitle: 'Pizza · Signature',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 600 },
      { label: 'Medium', price: 1050 },
      { label: 'Large', price: 1550 }
    ]
  },
  {
    id: 'pizza-mughlai',
    category: 'pizza',
    name: 'Mughlai Pizza',
    subtitle: 'Pizza · Signature',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 600 },
      { label: 'Medium', price: 1050 },
      { label: 'Large', price: 1550 }
    ]
  },
  {
    id: 'pizza-double-extreme-crispy',
    category: 'pizza',
    name: 'Double Extreme Crispy',
    subtitle: 'Pizza · Multi-Size',
    image: IMAGES.pizza,
    variants: [
      { label: 'Medium', price: 1200 },
      { label: 'Large', price: 1800 },
      { label: 'XL', price: 2700 }
    ]
  },
  {
    id: 'pizza-kabab-stuffer',
    category: 'pizza',
    name: 'Kabab Stuffer',
    subtitle: 'Pizza · Stuffed Crust',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 600 },
      { label: 'Medium', price: 1100 },
      { label: 'Large', price: 1600 }
    ]
  },
  {
    id: 'pizza-crown-crust',
    category: 'pizza',
    name: 'Crown Crust Pizza',
    subtitle: 'Pizza · Stuffed Crust',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 600 },
      { label: 'Medium', price: 1100 },
      { label: 'Large', price: 1600 }
    ]
  },
  {
    id: 'pizza-gola-kabab',
    category: 'pizza',
    name: 'Gola Kabab Pizza',
    subtitle: 'Pizza · Stuffed Crust',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 600 },
      { label: 'Medium', price: 1100 },
      { label: 'Large', price: 1600 }
    ]
  },
  {
    id: 'pizza-cheese-stuffer',
    category: 'pizza',
    name: 'Cheese Stuffer',
    subtitle: 'Pizza · Stuffed Crust',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 600 },
      { label: 'Medium', price: 1100 },
      { label: 'Large', price: 1600 }
    ]
  },
  {
    id: 'pizza-cheese-lover',
    category: 'pizza',
    name: 'Cheese Lover Pizza',
    subtitle: 'Pizza · Classic Cheese',
    image: IMAGES.pizza,
    variants: [
      { label: 'Small', price: 500 },
      { label: 'Medium', price: 900 },
      { label: 'Large', price: 1150 }
    ]
  },
  {
    id: 'pizza-double-stuff-behari',
    category: 'pizza',
    name: 'Double Stuff Behari Pizza',
    subtitle: 'Pizza · Specialty',
    image: IMAGES.pizza,
    variants: [
      { label: 'Medium', price: 1200 },
      { label: 'Large', price: 1800 }
    ]
  },
  {
    id: 'pizza-loaded',
    category: 'pizza',
    name: 'Loaded Pizza',
    subtitle: 'Pizza · Specialty',
    image: IMAGES.pizza,
    variants: [
      { label: 'Medium', price: 1400 },
      { label: 'Large', price: 2100 }
    ]
  },
  {
    id: 'pizza-arabic-egyptian-fatayer',
    category: 'pizza',
    name: 'Arabic Egyptian Fatayer',
    subtitle: 'Pizza · Specialty',
    image: IMAGES.pizza,
    variants: [{ label: 'Standard', price: 1000 }]
  },
  {
    id: 'pizza-chicago-peri-peri',
    category: 'pizza',
    name: 'Peri Peri Pizza',
    subtitle: 'Pizza · Chicago-Style',
    image: IMAGES.pizza,
    variants: [
      { label: 'Medium', price: 1500 },
      { label: 'Large', price: 1850 }
    ]
  },
  {
    id: 'pizza-chicago-original',
    category: 'pizza',
    name: 'Original Chicago',
    subtitle: 'Pizza · Chicago-Style',
    image: IMAGES.pizza,
    variants: [
      { label: 'Medium', price: 1500 },
      { label: 'Large', price: 1850 }
    ]
  },
  {
    id: 'pizza-chicago-beyond-butter',
    category: 'pizza',
    name: 'Beyond Butter',
    subtitle: 'Pizza · Chicago-Style',
    image: IMAGES.pizza,
    variants: [
      { label: 'Medium', price: 1500 },
      { label: 'Large', price: 1850 }
    ]
  },
  {
    id: 'pizza-chicago-greek-bbq',
    category: 'pizza',
    name: 'Greek BBQ',
    subtitle: 'Pizza · Chicago-Style',
    image: IMAGES.pizza,
    variants: [
      { label: 'Medium', price: 1500 },
      { label: 'Large', price: 1850 }
    ]
  },
  {
    id: 'pizza-super-limo',
    category: 'pizza',
    name: 'Super LIMO Pizza',
    subtitle: 'Pizza · 1 Meter Pizza Fun',
    image: IMAGES.pizzaDeals,
    variants: [{ label: '1 Meter', price: 3500 }]
  },

  // 2. PIZZA DEALS
  {
    id: 'pdeal-21',
    category: 'pizza-deals',
    name: 'Pizza Deal #21',
    subtitle: 'Pizza Deals',
    description: '2 Small Pizza, 1 Half Liter Drink',
    image: IMAGES.pizzaDeals,
    variants: [{ label: 'Deal', price: 1000 }]
  },
  {
    id: 'pdeal-22',
    category: 'pizza-deals',
    name: 'Pizza Deal #22',
    subtitle: 'Pizza Deals',
    description: '2 Medium Pizza, 1 Liter Drink',
    image: IMAGES.pizzaDeals,
    variants: [{ label: 'Deal', price: 1850 }]
  },
  {
    id: 'pdeal-23',
    category: 'pizza-deals',
    name: 'Pizza Deal #23',
    subtitle: 'Pizza Deals',
    description: '2 Large Pizza, 1.5 Liter Drink',
    image: IMAGES.pizzaDeals,
    variants: [{ label: 'Deal', price: 2350 }]
  },
  {
    id: 'pdeal-24',
    category: 'pizza-deals',
    name: 'Pizza Deal #24',
    subtitle: 'Pizza Deals',
    description: '1 Large Pizza, 2 Zinger Burger, 2 Paratha Rolls, 5 Pc Nuggets, 1.5 Liter',
    image: IMAGES.pizzaDeals,
    variants: [{ label: 'Deal', price: 2600 }]
  },
  {
    id: 'pdeal-25',
    category: 'pizza-deals',
    name: 'Pizza Deal #25',
    subtitle: 'Pizza Deals',
    description: '1 Medium Pizza, 5 Pc Nuggets, 2 Patty Burger, 2 Shawarma, 5 Hot Wings, 1.5 Liter',
    image: IMAGES.pizzaDeals,
    variants: [{ label: 'Deal', price: 2350 }]
  },
  {
    id: 'pdeal-26',
    category: 'pizza-deals',
    name: 'Pizza Deal #26',
    subtitle: 'Pizza Deals',
    description: '4 Zinger Burger, 1 Large Pizza, 1 Fruit Salad, 5 Hot Wings, 1.5 Liter',
    image: IMAGES.pizzaDeals,
    variants: [{ label: 'Deal', price: 2900 }]
  },
  {
    id: 'pdeal-27',
    category: 'pizza-deals',
    name: 'Pizza Deal #27',
    subtitle: 'Pizza Deals',
    description: '1 Large Pizza, 5 Zinger Burger, 1 Fruit Salad, 1 Small Pasta, 5 Hot Wings, 1.5 Liter',
    image: IMAGES.pizzaDeals,
    variants: [{ label: 'Deal', price: 3700 }]
  },
  {
    id: 'pdeal-28',
    category: 'pizza-deals',
    name: 'Pizza Deal #28',
    subtitle: 'Pizza Deals',
    description: '1 Small Pizza, 1 Fruit Salad, 1 500ml Drink',
    image: IMAGES.pizzaDeals,
    variants: [{ label: 'Deal', price: 900 }]
  },

  // 3. BURGER DEALS
  {
    id: 'bdeal-1',
    category: 'burger-deals',
    name: 'Burger Deal #1',
    subtitle: 'Burger Deals',
    description: '1 Zinger Burger, 1 Reg. Drink, 1 Fries',
    image: IMAGES.burgerDeals,
    variants: [{ label: 'Deal', price: 500 }]
  },
  {
    id: 'bdeal-2',
    category: 'burger-deals',
    name: 'Burger Deal #2',
    subtitle: 'Burger Deals',
    description: '1 Patty Burger, 1 Reg. Drink, 1 Fries',
    image: IMAGES.burgerDeals,
    variants: [{ label: 'Deal', price: 450 }]
  },
  {
    id: 'bdeal-3',
    category: 'burger-deals',
    name: 'Burger Deal #3',
    subtitle: 'Burger Deals',
    description: '1 Lava Burger, 1 Reg. Drink, 1 Fries',
    image: IMAGES.burgerDeals,
    variants: [{ label: 'Deal', price: 500 }]
  },
  {
    id: 'bdeal-4',
    category: 'burger-deals',
    name: 'Burger Deal #4',
    subtitle: 'Burger Deals',
    description: '1 Chicken Tikka Burger, 1 Reg. Drink, 1 Fries',
    image: IMAGES.burgerDeals,
    variants: [{ label: 'Deal', price: 530 }]
  },
  {
    id: 'bdeal-5',
    category: 'burger-deals',
    name: 'Burger Deal #5',
    subtitle: 'Burger Deals',
    description: '1 Double Crunch, 1 Reg. Drink, 1 Fries',
    image: IMAGES.burgerDeals,
    variants: [{ label: 'Deal', price: 700 }]
  },
  {
    id: 'bdeal-6',
    category: 'burger-deals',
    name: 'Burger Deal #6',
    subtitle: 'Burger Deals',
    description: '3 Zinger Burger, 1 Liter Drink, 1 Fries',
    image: IMAGES.burgerDeals,
    variants: [{ label: 'Deal', price: 1100 }]
  },
  {
    id: 'bdeal-7',
    category: 'burger-deals',
    name: 'Burger Deal #7',
    subtitle: 'Burger Deals',
    description: '1 Chicken Grill Burger, 1 Reg. Drink, 1 Fries',
    image: IMAGES.burgerDeals,
    variants: [{ label: 'Deal', price: 750 }]
  },
  {
    id: 'bdeal-8',
    category: 'burger-deals',
    name: 'Burger Deal #8',
    subtitle: 'Burger Deals',
    description: '5 Zinger Burger, 1.5 Liter Drink',
    image: IMAGES.burgerDeals,
    variants: [{ label: 'Deal', price: 1600 }]
  },
  {
    id: 'bdeal-9',
    category: 'burger-deals',
    name: 'Burger Deal #9',
    subtitle: 'Burger Deals',
    description: '5 Patty Burger, 1.5 Liter Drink',
    image: IMAGES.burgerDeals,
    variants: [{ label: 'Deal', price: 1300 }]
  },
  {
    id: 'bdeal-10',
    category: 'burger-deals',
    name: 'Burger Deal #10',
    subtitle: 'Burger Deals',
    description: '3 Patty Burger, 1 Liter Drink',
    image: IMAGES.burgerDeals,
    variants: [{ label: 'Deal', price: 850 }]
  },
  {
    id: 'bdeal-double',
    category: 'burger-deals',
    name: 'Double Deal',
    subtitle: 'Burger Deals',
    description: '2 Zinger Burger, 1 Half Liter Drink',
    image: IMAGES.burgerDeals,
    variants: [{ label: 'Deal', price: 680 }]
  },
  {
    id: 'bdeal-family',
    category: 'burger-deals',
    name: 'Family Deal',
    subtitle: 'Burger Deals',
    description: '10 Zinger Burger, 2 Drink 1 Liter',
    image: IMAGES.burgerDeals,
    variants: [{ label: 'Deal', price: 3100 }]
  },

  // 4. BURGERS
  {
    id: 'burger-patty',
    category: 'burgers',
    name: 'Patty Burger',
    subtitle: 'Burger Zone',
    supportsExtraCheese: true,
    image: IMAGES.burgers,
    variants: [{ label: 'Standard', price: 250 }]
  },
  {
    id: 'burger-zinger',
    category: 'burgers',
    name: 'Zinger Burger',
    subtitle: 'Burger Zone',
    supportsExtraCheese: true,
    image: IMAGES.burgers,
    variants: [{ label: 'Standard', price: 320 }]
  },
  {
    id: 'burger-lava',
    category: 'burgers',
    name: 'Lava Burger',
    subtitle: 'Burger Zone',
    supportsExtraCheese: true,
    image: IMAGES.burgers,
    variants: [{ label: 'Standard', price: 370 }]
  },
  {
    id: 'burger-peri-peri',
    category: 'burgers',
    name: 'Peri Peri Burger',
    subtitle: 'Burger Zone',
    supportsExtraCheese: true,
    image: IMAGES.burgers,
    variants: [{ label: 'Standard', price: 400 }]
  },
  {
    id: 'burger-injected',
    category: 'burgers',
    name: 'Injected Burger',
    subtitle: 'Burger Zone',
    supportsExtraCheese: true,
    image: IMAGES.burgers,
    variants: [{ label: 'Standard', price: 450 }]
  },
  {
    id: 'burger-double-crunch',
    category: 'burgers',
    name: 'Double Crunch Burger',
    subtitle: 'Burger Zone',
    supportsExtraCheese: true,
    image: IMAGES.burgers,
    variants: [{ label: 'Standard', price: 570 }]
  },
  {
    id: 'burger-tangy-jalapeno',
    category: 'burgers',
    name: 'Tangy Jalapeno',
    subtitle: 'Burger Zone',
    supportsExtraCheese: true,
    image: IMAGES.burgers,
    variants: [{ label: 'Standard', price: 570 }]
  },
  {
    id: 'burger-pizza',
    category: 'burgers',
    name: 'Pizza Burger',
    subtitle: 'Burger Zone',
    supportsExtraCheese: true,
    image: IMAGES.burgers,
    variants: [{ label: 'Standard', price: 600 }]
  },

  // 5. BEEF BURGERS
  {
    id: 'beef-mushroom-melt',
    category: 'beef-burgers',
    name: 'Beef Mushroom Melt',
    subtitle: 'Beef Burger',
    supportsExtraCheese: true,
    image: IMAGES.beefBurgers,
    variants: [{ label: 'Standard', price: 720 }]
  },

  // 6. ROLLS & WRAPS
  {
    id: 'roll-chicken-pratha',
    category: 'rolls-wraps',
    name: 'Chicken Pratha Roll',
    subtitle: 'Roll / Wrap Zone',
    image: IMAGES.rollsWraps,
    variants: [{ label: 'Standard', price: 280 }]
  },
  {
    id: 'roll-kabab',
    category: 'rolls-wraps',
    name: 'Kabab Roll',
    subtitle: 'Roll / Wrap Zone',
    image: IMAGES.rollsWraps,
    variants: [{ label: 'Standard', price: 300 }]
  },
  {
    id: 'roll-zinger-pratha',
    category: 'rolls-wraps',
    name: 'Zinger Pratha Roll',
    subtitle: 'Roll / Wrap Zone',
    image: IMAGES.rollsWraps,
    variants: [{ label: 'Standard', price: 320 }]
  },
  {
    id: 'roll-behari',
    category: 'rolls-wraps',
    name: 'Behari Roll',
    subtitle: 'Roll / Wrap Zone',
    image: IMAGES.rollsWraps,
    variants: [{ label: 'Standard', price: 520 }]
  },
  {
    id: 'roll-tampeeli',
    category: 'rolls-wraps',
    name: 'Tampeeli Roll',
    subtitle: 'Roll / Wrap Zone',
    image: IMAGES.rollsWraps,
    variants: [{ label: 'Standard', price: 550 }]
  },
  {
    id: 'roll-labistro',
    category: 'rolls-wraps',
    name: 'Labistro Roll',
    subtitle: 'Roll / Wrap Zone',
    image: IMAGES.rollsWraps,
    variants: [{ label: 'Standard', price: 600 }]
  },
  {
    id: 'wrap-arabic-grill',
    category: 'rolls-wraps',
    name: 'Arabic Grill Wrap',
    subtitle: 'Roll / Wrap Zone',
    image: IMAGES.rollsWraps,
    variants: [{ label: 'Standard', price: 600 }]
  },

  // 7. STARTERS
  {
    id: 'starter-al-baik-nuggets',
    category: 'starters',
    name: 'Al Baik Nuggets',
    subtitle: 'Starters',
    image: IMAGES.starters,
    variants: [
      { label: '5 Pcs', price: 350 },
      { label: '10 Pcs', price: 670 }
    ]
  },
  {
    id: 'starter-crispy-wings',
    category: 'starters',
    name: 'Crispy Wings',
    subtitle: 'Starters',
    image: IMAGES.starters,
    variants: [
      { label: '5 Pcs', price: 350 },
      { label: '10 Pcs', price: 670 }
    ]
  },
  {
    id: 'starter-honey-wings',
    category: 'starters',
    name: 'Honey Wings',
    subtitle: 'Starters',
    image: IMAGES.starters,
    variants: [
      { label: '5 Pcs', price: 420 },
      { label: '10 Pcs', price: 800 }
    ]
  },
  {
    id: 'starter-spicy-wings',
    category: 'starters',
    name: 'Spicy Wings',
    subtitle: 'Starters',
    image: IMAGES.starters,
    variants: [
      { label: 'Regular', price: 420 },
      { label: 'Large', price: 800 }
    ]
  },
  {
    id: 'starter-pizza-doner',
    category: 'starters',
    name: 'Pizza Doner',
    subtitle: 'Starters',
    image: IMAGES.starters,
    variants: [
      { label: 'Regular', price: 400 },
      { label: 'Large', price: 700 }
    ]
  },
  {
    id: 'starter-kabab-bites',
    category: 'starters',
    name: 'Kabab Bites',
    subtitle: 'Starters',
    image: IMAGES.starters,
    variants: [
      { label: 'Regular', price: 460 },
      { label: 'Large', price: 800 }
    ]
  },

  // 8. PLATTERS
  {
    id: 'platter-bihari',
    category: 'platters',
    name: 'Bihari Platter',
    subtitle: 'Platter',
    description: '4 Pc Behari Roll, 6 Pc Oven Baked Wings with Fries & Dip Sauce',
    image: IMAGES.platters,
    variants: [{ label: 'Platter', price: 1050 }]
  },
  {
    id: 'platter-labistro',
    category: 'platters',
    name: 'Labistro Platter',
    subtitle: 'Platter',
    description: '8 Pc Labistro Roll with Fries & Dip Sauce',
    image: IMAGES.platters,
    variants: [{ label: 'Platter', price: 1150 }]
  },

  // 9. PASTA
  {
    id: 'pasta-special',
    category: 'pasta',
    name: 'Special Pasta',
    subtitle: 'Pasta Zone',
    image: IMAGES.pasta,
    variants: [
      { label: 'Regular', price: 500 },
      { label: 'Large', price: 900 }
    ]
  },
  {
    id: 'pasta-crunchy',
    category: 'pasta',
    name: 'Crunchy Pasta',
    subtitle: 'Pasta Zone',
    image: IMAGES.pasta,
    variants: [
      { label: 'Regular', price: 500 },
      { label: 'Large', price: 800 }
    ]
  },
  {
    id: 'pasta-flamming',
    category: 'pasta',
    name: 'Flamming Pasta',
    subtitle: 'Pasta Zone',
    image: IMAGES.pasta,
    variants: [
      { label: 'Regular', price: 450 },
      { label: 'Large', price: 750 }
    ]
  },

  // 10. FRENCH FRIES
  {
    id: 'fries-plain',
    category: 'french-fries',
    name: 'Plain Fries',
    subtitle: 'French Fries Zone',
    image: IMAGES.fries,
    variants: [
      { label: 'Regular', price: 170 },
      { label: 'Large', price: 280 }
    ]
  },
  {
    id: 'fries-masala',
    category: 'french-fries',
    name: 'Masala Fries',
    subtitle: 'French Fries Zone',
    image: IMAGES.fries,
    variants: [
      { label: 'Regular', price: 200 },
      { label: 'Large', price: 350 }
    ]
  },
  {
    id: 'fries-garlic-mayo',
    category: 'french-fries',
    name: 'Garlic Mayo Fries',
    subtitle: 'French Fries Zone',
    image: IMAGES.fries,
    variants: [
      { label: 'Regular', price: 300 },
      { label: 'Large', price: 550 }
    ]
  },
  {
    id: 'fries-loaded',
    category: 'french-fries',
    name: 'Loaded Fries',
    subtitle: 'French Fries Zone',
    image: IMAGES.fries,
    variants: [
      { label: 'Regular', price: 420 },
      { label: 'Large', price: 750 }
    ]
  },

  // 11. INJECTED BROAST
  {
    id: 'broast-quarter',
    category: 'injected-broast',
    name: 'Quarter Broast',
    subtitle: 'Injected Broast',
    image: IMAGES.broast,
    variants: [{ label: 'Quarter', price: 500 }]
  },
  {
    id: 'broast-half',
    category: 'injected-broast',
    name: 'Half Broast',
    subtitle: 'Injected Broast',
    image: IMAGES.broast,
    variants: [{ label: 'Half', price: 950 }]
  },
  {
    id: 'broast-full',
    category: 'injected-broast',
    name: 'Full Broast',
    subtitle: 'Injected Broast',
    image: IMAGES.broast,
    variants: [{ label: 'Full', price: 1800 }]
  },
  {
    id: 'broast-leg-piece',
    category: 'injected-broast',
    name: 'Chicken Leg Piece',
    subtitle: 'Chicken Piece',
    image: IMAGES.broast,
    variants: [{ label: 'Single', price: 400 }]
  },
  {
    id: 'broast-chest-piece',
    category: 'injected-broast',
    name: 'Chicken Chest Piece',
    subtitle: 'Chicken Piece',
    image: IMAGES.broast,
    variants: [{ label: 'Single', price: 450 }]
  },

  // 12. SANDWICHES
  {
    id: 'sandwich-pizza',
    category: 'sandwiches',
    name: 'Pizza Sandwich',
    subtitle: 'Sandwich Zone',
    image: IMAGES.sandwiches,
    variants: [{ label: 'Standard', price: 550 }]
  },
  {
    id: 'sandwich-special-mexican',
    category: 'sandwiches',
    name: 'Special Mexican Sandwich',
    subtitle: 'Sandwich Zone',
    image: IMAGES.sandwiches,
    variants: [{ label: 'Standard', price: 650 }]
  },
  {
    id: 'sandwich-signature',
    category: 'sandwiches',
    name: 'Signature Sandwich',
    subtitle: 'Sandwich',
    image: IMAGES.sandwiches,
    variants: [{ label: 'Standard', price: 720 }]
  }
];
