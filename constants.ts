import { Cake } from './types';

export const CAKES: Cake[] = [
  {
    id: 'c1',
    name: 'Velvet Rose Delight',
    description: 'Our signature red velvet sponge layered with silky cream cheese frosting and edible rose petals.',
    price: 45,
    image: 'https://picsum.photos/seed/cake1/600/600',
    category: 'signature',
    rating: 4.9,
  },
  {
    id: 'c2',
    name: 'Dark Chocolate Truffle',
    description: 'Intense 70% cocoa chocolate cake with ganache glaze and handcrafted chocolate shards.',
    price: 55,
    image: 'https://picsum.photos/seed/cake2/600/600',
    category: 'signature',
    rating: 4.8,
  },
  {
    id: 'c3',
    name: 'Lemon Berry Bliss',
    description: 'Zesty lemon sponge with fresh blueberry compote and light whipped cream.',
    price: 40,
    image: 'https://picsum.photos/seed/cake3/600/600',
    category: 'seasonal',
    rating: 4.7,
  },
  {
    id: 'c4',
    name: 'Elegant White Wedding',
    description: 'Classic vanilla bean tiers with delicate floral piping and pearl accents. Serves 20.',
    price: 180,
    image: 'https://picsum.photos/seed/cake4/600/600',
    category: 'wedding',
    rating: 5.0,
  },
  {
    id: 'c5',
    name: 'Carrot Walnut Crunch',
    description: 'Spiced carrot cake packed with walnuts and raisins, topped with cream cheese frosting.',
    price: 38,
    image: 'https://picsum.photos/seed/cake5/600/600',
    category: 'signature',
    rating: 4.6,
  },
  {
    id: 'c6',
    name: 'Pastel Cupcake Box',
    description: 'A dozen assorted cupcakes in vanilla, strawberry, and pistachio flavors.',
    price: 32,
    image: 'https://picsum.photos/seed/cake6/600/600',
    category: 'cupcake',
    rating: 4.8,
  },
];

export const PRICES = {
  size: {
    '6inch': 30,
    '8inch': 45,
    '10inch': 60,
    'tier2': 120,
  },
  flavor: {
    'vanilla': 0,
    'chocolate': 5,
    'red_velvet': 8,
    'lemon': 5,
    'carrot': 6,
  },
  filling: {
    'strawberry': 5,
    'chocolate_ganache': 8,
    'cream_cheese': 6,
    'vanilla_custard': 4,
  },
  frosting: {
    'buttercream': 0,
    'whipped_cream': 0,
    'fondant': 15,
  },
  topping: 3, // per topping
};
