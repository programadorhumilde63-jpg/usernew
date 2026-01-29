
import { Category, MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Tuna Tartare & Yuzu Citrus',
    description: 'Fresh bluefin tuna, avocado mousse, pickled ginger, and a vibrant yuzu-soy emulsion.',
    price: 32,
    category: Category.STARTERS,
    image: 'https://images.unsplash.com/photo-1533777324565-a040eb52facd?auto=format&fit=crop&q=80&w=1000',
    tags: ['Seafood', 'Signature']
  },
  {
    id: '2',
    name: 'Artisanal Burrata',
    description: 'Creamy burrata from Puglia, heirloom tomatoes, aged balsamic, and basil oil pearls.',
    price: 26,
    category: Category.STARTERS,
    image: 'https://images.unsplash.com/photo-1629118330164-909562919864?auto=format&fit=crop&q=80&w=1000',
    tags: ['Vegetarian']
  },
  {
    id: '3',
    name: 'Wagyu Beef Carpaccio',
    description: 'Thinly sliced A5 Wagyu, black truffle aioli, parmesan crisps, and wild arugula.',
    price: 48,
    category: Category.STARTERS,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1000',
    tags: ['Premium']
  },
  {
    id: '4',
    name: '45-Day Dry-Aged Ribeye',
    description: 'Prime cut grilled over binchotan charcoal, served with marrow-infused bordelaise.',
    price: 88,
    category: Category.MAIN_COURSES,
    image: 'https://images.unsplash.com/photo-1546241072-48010ad28c2c?auto=format&fit=crop&q=80&w=1000',
    tags: ['Meat']
  },
  {
    id: '5',
    name: 'Black Truffle Risotto',
    description: 'Acquerello rice, seasonal black truffles, 36-month aged Parmigiano Reggiano.',
    price: 42,
    category: Category.MAIN_COURSES,
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=1000',
    tags: ['Vegetarian', 'Truffle']
  },
  {
    id: '6',
    name: 'Seared Hokkaido Scallops',
    description: 'Pan-seared jumbo scallops, parsnip puree, pomegranate, and brown butter foam.',
    price: 52,
    category: Category.MAIN_COURSES,
    image: 'https://images.unsplash.com/photo-1532639193859-bbf298172117?auto=format&fit=crop&q=80&w=1000',
    tags: ['Seafood']
  },
  {
    id: '7',
    name: 'Valrhona Chocolate Orb',
    description: 'Dark chocolate shell, warm caramel reduction, and Madagascar vanilla bean gelato.',
    price: 22,
    category: Category.DESSERTS,
    image: 'https://images.unsplash.com/photo-1579372781848-6582f9ebe616?auto=format&fit=crop&q=80&w=1000',
    tags: ['Sweet']
  },
  {
    id: '8',
    name: 'Deconstructed Lemon Tart',
    description: 'Sicilian lemon curd, toasted Italian meringue, and buttery shortbread crumbles.',
    price: 18,
    category: Category.DESSERTS,
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=1000',
    tags: ['Refreshing']
  },
  {
    id: '9',
    name: 'Aura Smoked Old Fashioned',
    description: 'Hand-selected bourbon, cedar wood smoke, and house-made orange bitters.',
    price: 24,
    category: Category.DRINKS,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000',
    tags: ['Signature Cocktail']
  }
];

export const RESTAURANT_INFO = {
  name: 'Aura Culinary',
  address: '123 Gourmet Lane, Cityville, ST 56789',
  phone: '(555) 123-4567',
  email: 'info@auraculinary.com',
  hours: [
    { day: 'Tuesday - Saturday', hours: '5:30 PM - 10:00 PM' },
    { day: 'Sunday', hours: '11:00 AM - 2:30 PM (Brunch)' },
    { day: 'Monday', hours: 'Closed' }
  ]
};
