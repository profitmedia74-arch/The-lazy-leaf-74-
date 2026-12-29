
export const BUSINESS = {
  name: 'The Lazy Leaf',
  tagline: 'Pure Vegetarian Cafe & Garden Dining',
  subtitle: 'Artisan coffee, comforting global plates, South Indian classics, and leafy courtyard seating in the heart of Talwandi, Kota.',
  established: '2023',
  fssai: '12223034000058',
  priceForTwo: '₹500 – ₹800 for two',
  dietary: '100% Pure Vegetarian',
  phoneDisplay: '+91 86191 23182',
  phoneHref: 'tel:+918619123182',
  secondaryPhoneDisplay: '+91 77330 76060',
  secondaryPhoneHref: 'tel:+917733076060',
  whatsappNumber: '918619123182',
  addressLine1: 'B-257, Sector-B, Commerce College Road',
  addressLine2: 'Near Unacademy Institute, Talwandi',
  cityLine: 'Kota, Rajasthan 324005, India',
  fullAddress: 'B-257, Sector-B, Commerce College Road, near Unacademy Institute, Talwandi, Kota, Rajasthan 324005',
  hoursShort: '11:00 AM – 11:00 PM',
  hoursDays: 'Open Daily · Monday – Sunday',
  openHour: 11,
  closeHour: 23,
  instagramHandle: '@thelazyleafkota',
  instagramUrl: 'https://www.instagram.com/thelazyleafkota/',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=The+Lazy+Leaf+B-257+Commerce+College+Road+Talwandi+Kota+Rajasthan+324005',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=The%20Lazy%20Leaf%2C%20B-257%20Commerce%20College%20Road%2C%20Talwandi%2C%20Kota%2C%20Rajasthan%20324005&t=&z=16&ie=UTF8&iwloc=&output=embed',
  swiggyDeliveryUrl: 'https://www.swiggy.com/city/kota/the-lazy-leaf-talwandi-rest918061',
  swiggyDineoutUrl: 'https://www.swiggy.com/restaurants/kota/talwandi/the-lazy-leaf-1276464/dineout',
  districtUrl: 'https://www.district.in/dining/kota/the-lazy-leaf-talwandi',
  magicpinUrl: 'https://magicpin.in/Kota/Talwandi/Restaurant/The-Lazy-Leaf/store/15713b3/menu',
};

export const WEEKLY_HOURS = [
  { day: 'Monday', short: 'Mon', hours: '11:00 AM – 11:00 PM' },
  { day: 'Tuesday', short: 'Tue', hours: '11:00 AM – 11:00 PM' },
  { day: 'Wednesday', short: 'Wed', hours: '11:00 AM – 11:00 PM' },
  { day: 'Thursday', short: 'Thu', hours: '11:00 AM – 11:00 PM' },
  { day: 'Friday', short: 'Fri', hours: '11:00 AM – 11:00 PM' },
  { day: 'Saturday', short: 'Sat', hours: '11:00 AM – 11:00 PM' },
  { day: 'Sunday', short: 'Sun', hours: '11:00 AM – 11:00 PM' },
];

export const PLATFORM_RATINGS = [
  { platform: 'Google', rating: '4.5', count: '846 reviews', url: BUSINESS.mapsDirectionsUrl },
  { platform: 'Zomato / District', rating: '4.6', count: '109 ratings', url: BUSINESS.districtUrl },
  { platform: 'Magicpin', rating: '4.6', count: '1,320 ratings', url: BUSINESS.magicpinUrl },
  { platform: 'Swiggy', rating: '4.3', count: '401 ratings', url: BUSINESS.swiggyDeliveryUrl },
];

export const RATING_BREAKDOWN = [
  { stars: 5, count: 591 },
  { stars: 4, count: 108 },
  { stars: 3, count: 34 },
  { stars: 2, count: 18 },
  { stars: 1, count: 41 },
];

export const DISTRICT_SUBSCORES = [
  { label: 'Service', score: 4.8 },
  { label: 'Food', score: 4.7 },
  { label: 'Ambience', score: 4.6 },
];

export const SIGNATURES = [
  {
    id: 'sig-pizza',
    category: 'Pizza',
    categoryKey: 'pizza-pasta',
    name: 'Tandoori Paneer Pizza',
    price: 405,
    description:
      'Hand-tossed crust layered with smoky tandoori paneer cubes, crisp bell peppers, red onions, olives, sweet corn, and melted mozzarella.',
    image: `${import.meta.env.BASE_URL}images/tandoori-pizza.jpg`,
    alt: 'Hand-tossed Tandoori Paneer Pizza on a wooden paddle board',
  },
  {
    id: 'sig-coffee',
    category: 'Coffee Bar',
    categoryKey: 'coffee-tea',
    name: 'Tiramisu Cold Coffee & Cappuccino',
    price: 225,
    priceLabel: '₹155 – ₹225',
    description:
      'Rich layered cold coffee dusted with cocoa alongside freshly pulled hazelnut, caramel, or vanilla cappuccino (250 ml).',
    image: `${import.meta.env.BASE_URL}images/coffee-bar.jpg`,
    alt: 'Iced Tiramisu cold coffee and frothy hazelnut cappuccino on a wooden cafe table',
  },
  {
    id: 'sig-dosa',
    category: 'South Indian',
    categoryKey: 'south-indian',
    name: 'Mysore Masala Dosa',
    price: 235,
    description:
      'Crisp golden rice crepe lined with spiced red chutney and comforting potato masala, served with coconut chutney, tomato chutney, and steaming sambar.',
    image: `${import.meta.env.BASE_URL}images/mysore-dosa.jpg`,
    alt: 'Crispy golden Mysore Masala Dosa served with chutneys and sambar in brass bowls',
  },
  {
    id: 'sig-tikka',
    category: 'Tandoor',
    categoryKey: 'starters-tandoor',
    name: 'Tandoori Paneer Tikka',
    price: 335,
    description:
      'Char-grilled cottage cheese skewers marinated in spiced yogurt with peppers and onions, plated with mint-coriander chutney and pickled rings.',
    image: `${import.meta.env.BASE_URL}images/paneer-tikka.jpg`,
    alt: 'Char-grilled Tandoori Paneer Tikka skewers on a slate board with mint chutney',
  },
];

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Items' },
  { id: 'coffee-tea', label: 'Coffee & Tea' },
  { id: 'cold-drinks', label: 'Cold Coffee & Shakes' },
  { id: 'pizza-pasta', label: 'Pizza & Pasta' },
  { id: 'starters-tandoor', label: 'Starters & Tandoor' },
  { id: 'south-indian', label: 'South Indian' },
  { id: 'chinese-bowls', label: 'Chinese, Soups & Salads' },
];

export const MENU_ITEMS = [
  // Coffee & Hot Brews
  { id: 'c1', name: 'Vanilla Cappuccino', group: 'Hot Coffee (250 ml)', category: 'coffee-tea', price: 155, popular: true },
  { id: 'c2', name: 'Caramel Cappuccino', group: 'Hot Coffee (250 ml)', category: 'coffee-tea', price: 155 },
  { id: 'c3', name: 'Hazelnut Cappuccino', group: 'Hot Coffee (250 ml)', category: 'coffee-tea', price: 155, popular: true },
  { id: 'c4', name: 'Cafe Mocha', group: 'Hot Coffee (250 ml)', category: 'coffee-tea', price: 155 },
  { id: 'c5', name: 'Cafe Latte', group: 'Hot Coffee (250 ml)', category: 'coffee-tea', price: 155 },
  { id: 'c6', name: 'Hot Nutella', group: 'Hot Chocolate', category: 'coffee-tea', price: 225, popular: true },
  { id: 'c7', name: 'Hot Chocolate', group: 'Hot Chocolate', category: 'coffee-tea', price: 175 },
  { id: 't1', name: 'Green Tea', group: 'Tea', category: 'coffee-tea', price: 95 },
  { id: 't2', name: 'Special Masala Tea', group: 'Tea', category: 'coffee-tea', price: 75 },
  { id: 't3', name: 'Ginger Tea', group: 'Tea', category: 'coffee-tea', price: 75 },
  { id: 't4', name: 'Lemon Tea', group: 'Tea', category: 'coffee-tea', price: 75 },
  { id: 't5', name: 'Classic Tea', group: 'Tea', category: 'coffee-tea', price: 65 },

  // Iced Coffee, Shakes & Coolers
  { id: 'cc1', name: 'Tiramisu Cold Coffee', group: 'Cold Coffee', category: 'cold-drinks', price: 225, popular: true },
  { id: 'cc2', name: 'Choco Passion Cold Coffee', group: 'Cold Coffee', category: 'cold-drinks', price: 225 },
  { id: 'ic1', name: 'Iced Caramel', group: 'Iced Coffee', category: 'cold-drinks', price: 165 },
  { id: 'ic2', name: 'Iced Mocha', group: 'Iced Coffee', category: 'cold-drinks', price: 155 },
  { id: 'ic3', name: 'Iced Latte', group: 'Iced Coffee', category: 'cold-drinks', price: 155 },
  { id: 'ic4', name: 'Ice Cappuccino', group: 'Iced Coffee', category: 'cold-drinks', price: 155 },
  { id: 'sh1', name: 'Nutella Shake', group: 'Thick Shakes', category: 'cold-drinks', price: 265, popular: true },
  { id: 'sh2', name: 'Kitkat Shake', group: 'Thick Shakes', category: 'cold-drinks', price: 245 },
  { id: 'sh3', name: 'Oreo Shake', group: 'Thick Shakes', category: 'cold-drinks', price: 235, popular: true },
  { id: 'sh4', name: 'Strawberry Shake', group: 'Thick Shakes', category: 'cold-drinks', price: 225 },
  { id: 'sh5', name: 'Mango Pulp Shake', group: 'Thick Shakes', category: 'cold-drinks', price: 225 },
  { id: 'cl1', name: 'Mint Lemon Ice Tea', group: 'Coolers', category: 'cold-drinks', price: 155 },
  { id: 'cl2', name: 'Lemon Ice Tea', group: 'Coolers', category: 'cold-drinks', price: 145 },
  { id: 'cl3', name: 'Masala Lemonade', group: 'Coolers', category: 'cold-drinks', price: 135 },
  { id: 'mk1', name: 'Watermelon Punch', group: 'Mocktails', category: 'cold-drinks', price: 155 },
  { id: 'mk2', name: 'Strawberry Mojito', group: 'Mocktails', category: 'cold-drinks', price: 155 },
  { id: 'mk3', name: 'Kiwi Mojito', group: 'Mocktails', category: 'cold-drinks', price: 155 },
  { id: 'mk4', name: 'Green Apple Mojito', group: 'Mocktails', category: 'cold-drinks', price: 155 },
  { id: 'mk5', name: 'Virgin Mojito', group: 'Mocktails', category: 'cold-drinks', price: 135 },

  // Pizza, Pasta & Italian Breads
  { id: 'pz1', name: 'TLL Special Pizza', group: 'Hand-Tossed Pizza', category: 'pizza-pasta', price: 525, popular: true },
  { id: 'pz2', name: 'Tandoori Paneer Pizza', group: 'Hand-Tossed Pizza', category: 'pizza-pasta', price: 405, popular: true },
  { id: 'pz3', name: 'Farm Fresh Pizza', group: 'Hand-Tossed Pizza', category: 'pizza-pasta', price: 395 },
  { id: 'pz4', name: 'Olive Garlic Cheese Pizza', group: 'Hand-Tossed Pizza', category: 'pizza-pasta', price: 375 },
  { id: 'pz5', name: 'Classic Margherita', group: 'Hand-Tossed Pizza', category: 'pizza-pasta', price: 355 },
  { id: 'pa1', name: 'Penne Alfredo (White Sauce)', group: 'Pasta & Baked', category: 'pizza-pasta', price: 365, popular: true },
  { id: 'pa2', name: 'Penne Rosa (Pink Sauce)', group: 'Pasta & Baked', category: 'pizza-pasta', price: 355 },
  { id: 'pa3', name: 'Spaghetti Marinara', group: 'Pasta & Baked', category: 'pizza-pasta', price: 355 },
  { id: 'pa4', name: 'Spaghetti Aglio e Olio', group: 'Pasta & Baked', category: 'pizza-pasta', price: 335 },
  { id: 'pa5', name: 'Veg Au Gratin', group: 'Pasta & Baked', category: 'pizza-pasta', price: 325 },
  { id: 'pa6', name: 'Penne Arrabiata (Red Sauce)', group: 'Pasta & Baked', category: 'pizza-pasta', price: 315 },
  { id: 'gb1', name: 'Mexican Garlic Bread', group: 'Italian Breads', category: 'pizza-pasta', price: 275 },
  { id: 'gb2', name: 'Stuffed Garlic Bread', group: 'Italian Breads', category: 'pizza-pasta', price: 255 },
  { id: 'gb3', name: 'Cheese Garlic Bread', group: 'Italian Breads', category: 'pizza-pasta', price: 225, popular: true },

  // Starters, Burgers, Sandwiches & Tandoor
  { id: 'sz1', name: 'Oriental Sizzler', group: 'Sizzlers', category: 'starters-tandoor', price: 395, popular: true },
  { id: 'sz2', name: 'Singapuri Sizzler', group: 'Sizzlers', category: 'starters-tandoor', price: 355 },
  { id: 'td1', name: 'Tandoori Paneer Tikka', group: 'Tandoor', category: 'starters-tandoor', price: 335, popular: true },
  { id: 'td2', name: 'Angara Paneer Tikka', group: 'Tandoor', category: 'starters-tandoor', price: 335 },
  { id: 'td3', name: 'Stuffed Tandoori Mushroom', group: 'Tandoor', category: 'starters-tandoor', price: 315 },
  { id: 'td4', name: 'Soya Chaap', group: 'Tandoor', category: 'starters-tandoor', price: 275 },
  { id: 'mm1', name: 'Tandoori Momos', group: 'Momos & Snacks', category: 'starters-tandoor', price: 275, popular: true },
  { id: 'mm2', name: 'Afghani Momos', group: 'Momos & Snacks', category: 'starters-tandoor', price: 275 },
  { id: 'mm3', name: 'Veg Manchurian', group: 'Momos & Snacks', category: 'starters-tandoor', price: 245 },
  { id: 'mm4', name: 'Veg Momos', group: 'Momos & Snacks', category: 'starters-tandoor', price: 205 },
  { id: 'sw1', name: 'The Lazy Leaf Special Sandwich', group: 'Sandwiches & Burger', category: 'starters-tandoor', price: 295, popular: true },
  { id: 'sw2', name: 'Tandoori Cheese Paneer Sandwich', group: 'Sandwiches & Burger', category: 'starters-tandoor', price: 225 },
  { id: 'sw3', name: 'Cheese Corn Sandwich', group: 'Sandwiches & Burger', category: 'starters-tandoor', price: 185 },
  { id: 'sw4', name: 'Veg Cheese Burger', group: 'Sandwiches & Burger', category: 'starters-tandoor', price: 135 },
  { id: 'sw5', name: 'Coleslaw Sandwich', group: 'Sandwiches & Burger', category: 'starters-tandoor', price: 125 },
  { id: 'nc1', name: 'Baked Mexican Nachos', group: 'Nachos & Loaded Fries', category: 'starters-tandoor', price: 275, popular: true },
  { id: 'nc2', name: 'Cheese Nachos', group: 'Nachos & Loaded Fries', category: 'starters-tandoor', price: 225 },
  { id: 'nc3', name: 'Plain Nachos', group: 'Nachos & Loaded Fries', category: 'starters-tandoor', price: 205 },
  { id: 'fr1', name: 'Cheese Salsa Fries', group: 'Nachos & Loaded Fries', category: 'starters-tandoor', price: 215 },
  { id: 'fr2', name: 'Masala Fries', group: 'Nachos & Loaded Fries', category: 'starters-tandoor', price: 195 },
  { id: 'fr3', name: 'French Fries', group: 'Nachos & Loaded Fries', category: 'starters-tandoor', price: 155 },

  // South Indian & Uttapam
  { id: 'si1', name: 'Pizza Dosa', group: 'Dosa', category: 'south-indian', price: 255 },
  { id: 'si2', name: 'Mexican Dosa', group: 'Dosa', category: 'south-indian', price: 255 },
  { id: 'si3', name: 'Paneer Masala Dosa', group: 'Dosa', category: 'south-indian', price: 245, popular: true },
  { id: 'si4', name: 'Mysore Masala Dosa', group: 'Dosa', category: 'south-indian', price: 235, popular: true },
  { id: 'si5', name: 'Mysore Plain Dosa', group: 'Dosa', category: 'south-indian', price: 225 },
  { id: 'ut1', name: 'Paneer Tikka Mint Uttapam', group: 'Uttapam', category: 'south-indian', price: 175 },
  { id: 'ut2', name: 'Tomato & Capsicum Uttapam', group: 'Uttapam', category: 'south-indian', price: 155 },
  { id: 'ut3', name: 'Onion & Tomato Uttapam', group: 'Uttapam', category: 'south-indian', price: 155 },
  { id: 'ut4', name: 'Mix Vegetable Uttapam', group: 'Uttapam', category: 'south-indian', price: 155 },
  { id: 'ut5', name: 'Plain Masala Uttapam', group: 'Uttapam', category: 'south-indian', price: 145 },

  // Indo-Chinese, Soups & Salads
  { id: 'rn1', name: 'Butter Chilli Garlic Noodles', group: 'Rice & Noodles', category: 'chinese-bowls', price: 255 },
  { id: 'rn2', name: 'Schezwan Noodles', group: 'Rice & Noodles', category: 'chinese-bowls', price: 245 },
  { id: 'rn3', name: 'Schezwan Rice', group: 'Rice & Noodles', category: 'chinese-bowls', price: 245 },
  { id: 'rn4', name: 'Hakka Noodles', group: 'Rice & Noodles', category: 'chinese-bowls', price: 235, popular: true },
  { id: 'rn5', name: 'Veg Fried Rice', group: 'Rice & Noodles', category: 'chinese-bowls', price: 235 },
  { id: 'sp1', name: 'Mushroom Soup', group: 'Soups', category: 'chinese-bowls', price: 235, popular: true },
  { id: 'sp2', name: 'Cream of Tomato Soup', group: 'Soups', category: 'chinese-bowls', price: 195 },
  { id: 'sp3', name: 'Manchow Soup', group: 'Soups', category: 'chinese-bowls', price: 195 },
  { id: 'sp4', name: 'Lemon & Coriander Soup', group: 'Soups', category: 'chinese-bowls', price: 195 },
  { id: 'sp5', name: 'Hot & Sour Soup', group: 'Soups', category: 'chinese-bowls', price: 195 },
  { id: 'sl1', name: 'Greek Salad', group: 'Salads', category: 'chinese-bowls', price: 355 },
  { id: 'sl2', name: 'Fresh Orchard Salad', group: 'Salads', category: 'chinese-bowls', price: 305 },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    src: `${import.meta.env.BASE_URL}images/hero-interior.jpg`,
    title: 'Sunlit Indoor Sanctuary',
    subtitle: 'Botanical rafters, sage velvet booths & warm natural light',
    span: 'wide',
  },
  {
    id: 'g2',
    src: `${import.meta.env.BASE_URL}images/garden-seating.jpg`,
    title: 'Evening Garden Courtyard',
    subtitle: 'Outdoor seating beneath warm string lights and lush ferns',
    span: 'tall',
  },
  {
    id: 'g3',
    src: `${import.meta.env.BASE_URL}images/coffee-bar.jpg`,
    title: 'Tiramisu Cold Coffee & Cappuccino',
    subtitle: 'Crafted fresh at our espresso bar daily',
    span: 'standard',
  },
  {
    id: 'g4',
    src: `${import.meta.env.BASE_URL}images/tandoori-pizza.jpg`,
    title: 'Tandoori Paneer Pizza',
    subtitle: 'Hand-tossed, bubbly crust with charred paneer & garden veggies',
    span: 'standard',
  },
  {
    id: 'g5',
    src: `${import.meta.env.BASE_URL}images/mysore-dosa.jpg`,
    title: 'Mysore Masala Dosa',
    subtitle: 'Crisp South Indian classic with chutneys & sambar',
    span: 'standard',
  },
  {
    id: 'g6',
    src: `${import.meta.env.BASE_URL}images/paneer-tikka.jpg`,
    title: 'Tandoori Paneer Tikka',
    subtitle: 'Smoky skewers straight off the tandoor with mint chutney',
    span: 'standard',
  },
  {
    id: 'g7',
    src: `${import.meta.env.BASE_URL}images/baked-nachos.jpg`,
    title: 'Baked Mexican Nachos',
    subtitle: 'Loaded with melted cheese, kidney beans, olives & fresh salsa',
    span: 'standard',
  },
];

export const REVIEWS = [
  {
    id: 'r1',
    author: 'Misha Bothra',
    source: 'Google',
    rating: 5,
    detail: 'Lunch · ₹400–600',
    text: "The food is really good. You don't need to think twice about ordering anything from here. Best food, wonderful ambience, friendly staff — what else one would need. We have a 3 year old daughter. The staff was really polite and friendly with her. We had ordered ghee dosa for her and it was yum!",
  },
  {
    id: 'r2',
    author: 'Mayuri',
    source: 'Zomato / District',
    rating: 5,
    detail: 'Verified Diner',
    text: 'The food was so tasty and the vibe is so peaceful. Overall amazing experience!',
  },
  {
    id: 'r3',
    author: 'Akshay Jain',
    source: 'Google Local Guide',
    rating: 5,
    detail: '₹200–400',
    text: 'Amazing experience! Food A-one, ambience superb, interior fabulous, vibes perfect. This place is truly a hidden gem in Kota. Will definitely be back!',
  },
  {
    id: 'r4',
    author: 'Verified Guest',
    source: 'Zomato / District',
    rating: 5,
    detail: 'Dine-In',
    text: 'Hakka noodles, cheese garlic bread and white sauce pasta — all three were super delicious.',
  },
  {
    id: 'r5',
    author: 'Antisocial',
    source: 'Google',
    rating: 5,
    detail: 'Dine-In',
    text: 'Visited The Lazy Leaf and really enjoyed it. The place is very cute and aesthetic with a cozy feel. You can sit inside or outside, both are equally nice. The staff were polite and welcoming. Overall, a very chill and relaxing spot.',
  },
  {
    id: 'r6',
    author: 'Baemac',
    source: 'Google',
    rating: 5,
    detail: '₹400–600',
    text: 'Best place in town. Must try white sauce pasta and cheese cigar rolls here. The staff was so helpful with recommendations — Christmas eve was unforgettable!',
  },
  {
    id: 'r7',
    author: 'Gaurav',
    source: 'Zomato / District',
    rating: 4,
    detail: 'Verified Diner',
    text: "Overall good experience, bun items (like burger and pav bhaji fondue) can be improved, bun didn't seem fresh but other food items like BBQ and coffee were nice. Deepak served us well.",
  },
  {
    id: 'r8',
    author: 'Saumya',
    source: 'Zomato / District',
    rating: 4,
    detail: 'Verified Diner',
    text: 'Their Nutella cheesecake is an absolute delight — they must add it on Zomato as well!',
  },
];

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getKotaOpenStatus() {
  try {
    const now = new Date();
    const istParts = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: 'numeric',
      weekday: 'long',
      hour12: false,
    }).formatToParts(now);

    const hour = parseInt(istParts.find((p) => p.type === 'hour')?.value ?? '12', 10);
    const weekday = istParts.find((p) => p.type === 'weekday')?.value ?? 'Monday';
    const isOpen = hour >= BUSINESS.openHour && hour < BUSINESS.closeHour;
    return {
      isOpen,
      weekday,
      label: isOpen ? 'Open Now · Until 11:00 PM' : 'Closed · Opens at 11:00 AM',
    };
  } catch {
    return {
      isOpen: true,
      weekday: 'Today',
      label: 'Open Daily · 11:00 AM – 11:00 PM',
    };
  }
}
