import { MenuItem, Testimonial } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Arancini',
    description: 'Crispy risotto balls infused with black truffle oil, served with garlic aioli.',
    price: 14,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=800&auto=format&fit=crop',
    tags: ['Vegetarian', 'Popular']
  },
  {
    id: '2',
    name: 'Wagyu Beef Carpaccio',
    description: 'Thinly sliced raw Wagyu beef, parmesan shavings, capers, and truffle glaze.',
    price: 22,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?q=80&w=800&auto=format&fit=crop',
    tags: ['GF']
  },
  {
    id: '3',
    name: 'Pan-Seared Scallops',
    description: 'Jumbo scallops served on a bed of cauliflower purée with crispy pancetta.',
    price: 18,
    category: 'starters',
    image: 'https://www.wellplated.com/wp-content/uploads/2025/02/perfect-pan-seared-scallops.jpg',
    tags: ['Seafood']
  },
  {
    id: '16',
    name: 'Burrata & Heirloom Tomato',
    description: 'Fresh creamy burrata, basil pesto, pine nuts, and balsamic reduction.',
    price: 19,
    category: 'starters',
    image: 'https://images.squarespace-cdn.com/content/v1/61126f988b287208e9da25ea/3139ba2f-2f8b-4bee-bc43-0f1772dfcfaf/Burrata-and-Heirloom-Tomato-Salad-with-Balsamic-Glaze.png?format=500w',
    tags: ['Vegetarian', 'New']
  },
  {
    id: '10',
    name: 'Lobster Bisque',
    description: 'Rich and creamy soup made with fresh Atlantic lobster, finished with cognac and chives.',
    price: 16,
    category: 'starters',
    image: 'https://cafedelites.com/wp-content/uploads/2020/02/Lobster-Bisque-IMAGE-2.jpg',
    tags: ['Classic']
  },
  {
    id: '4',
    name: 'Herb-Crusted Lamb Rack',
    description: 'Served pink with fondant potatoes, seasonal greens, and a red wine jus.',
    price: 38,
    category: 'mains',
    image: 'https://cheframsayrecipes.com/wp-content/uploads/2024/11/Gordon-Ramsay-Herb-Crusted-Lamb-Rack-Recipe1-683x1024.png',
    tags: ['Chef Choice']
  },
  {
    id: '5',
    name: 'Wild Mushroom Risotto',
    description: 'Arborio rice slow-cooked with porcini mushrooms, finished with truffle butter.',
    price: 26,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800&auto=format&fit=crop',
    tags: ['Vegetarian', 'GF']
  },
  {
    id: '17',
    name: 'Lobster Ravioli',
    description: 'Hand-made pasta filled with lobster meat in a saffron cream sauce.',
    price: 36,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800&auto=format&fit=crop',
    tags: ['Seafood', 'New']
  },
  {
    id: '6',
    name: 'Miso Glazed Black Cod',
    description: 'Sustainably sourced cod marinated in sweet miso, served with bok choy.',
    price: 42,
    category: 'mains',
    image: 'https://themom100.com/wp-content/uploads/2023/08/miso-cod-28599-600x600.jpg',
    tags: ['Seafood']
  },
  {
    id: '11',
    name: 'Duck Confit',
    description: 'Slow-cooked duck leg with crisp skin, served with puy lentils and orange glaze.',
    price: 34,
    category: 'mains',
    image: 'https://i.redd.it/nbn4c83j0k351.jpg',
    tags: ['Signature']
  },
  {
    id: '7',
    name: 'Dark Chocolate Fondant',
    description: 'Warm chocolate cake with a molten center, served with vanilla bean ice cream.',
    price: 14,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800&auto=format&fit=crop',
    tags: ['Decadent']
  },
  {
    id: '8',
    name: 'Lemon Basil Tart',
    description: 'Zesty lemon curd in a buttery pastry shell, topped with italian meringue.',
    price: 12,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=800&auto=format&fit=crop',
    tags: ['Refreshing']
  },
  {
    id: '18',
    name: 'Classic Tiramisu',
    description: 'Espresso-soaked ladyfingers, mascarpone cream, and cocoa dust.',
    price: 13,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=800&auto=format&fit=crop',
    tags: ['Italian']
  },
  {
    id: '9',
    name: 'Artisan Cheese Board',
    description: 'Selection of local and imported cheeses, honeycomb, quince paste, and crackers.',
    price: 20,
    category: 'desserts',
    image: 'https://thumbs.dreamstime.com/b/mouthwatering-display-artisanal-cheeses-wooden-board-isolated-white-background-perfect-gourmet-food-photography-tasty-366229111.jpg',
    tags: ['Sharing']
  },
  {
    id: '12',
    name: 'Smoked Old Fashioned',
    description: 'Bourbon, maple syrup, and angostura bitters, smoked with oak wood chips.',
    price: 18,
    category: 'drinks',
    image: 'https://www.rouses.com/wp-content/uploads/2022/05/Social-Smoked-Old-Fashioned-RC.jpg',
    tags: ['Cocktail']
  },
  {
    id: '13',
    name: 'Moët & Chandon Impérial',
    description: 'Elegant golden straw yellow with green highlights, sparkling bouquet of vibrant apple.',
    price: 120,
    category: 'drinks',
    image: 'https://tse2.mm.bing.net/th/id/OIP.wiOFs5MqGT7j91sJ--83NAHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
    tags: ['Champagne', 'Bottle']
  },
  {
    id: '14',
    name: 'Cloudy Bay Sauvignon Blanc',
    description: 'Notes of kaffir lime and grapefruit, with a vibrant palate and crisp finish.',
    price: 16,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=800&auto=format&fit=crop',
    tags: ['White Wine', 'Glass']
  },
  {
    id: '15',
    name: 'Château Margaux 2015',
    description: 'Grand Cru Classé. Complex bouquet of dark berries, tobacco, and cedar.',
    price: 450,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1559563362-c667ba5f5480?q=80&w=800&auto=format&fit=crop',
    tags: ['Red Wine', 'Bottle']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Meher Afroz',
    role: 'Uttara',
    comment: 'The fusion of flavors in the Black Cod was nothing short of a revelation. A must-visit.',
    rating: 5
  },
  {
    id: '2',
    name: 'Sayma Sultana',
    role: 'Mirpur',
    comment: 'Impeccable service and the atmosphere is simply magical. The AI Chef recommendation was spot on!',
    rating: 5
  },
  {
    id: '3',
    name: 'Sarwar Kainat',
    role: 'Barishal',
    comment: 'An impressive wine list that pairs perfectly with their robust menu.',
    rating: 4
  }
];
