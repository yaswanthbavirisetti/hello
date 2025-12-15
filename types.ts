export interface Cake {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'signature' | 'wedding' | 'cupcake' | 'seasonal';
  rating: number;
  calories?: number;
}

export interface CustomCakeConfig {
  size: '6inch' | '8inch' | '10inch' | 'tier2';
  flavor: 'vanilla' | 'chocolate' | 'red_velvet' | 'lemon' | 'carrot';
  filling: 'strawberry' | 'chocolate_ganache' | 'cream_cheese' | 'vanilla_custard';
  frosting: 'buttercream' | 'fondant' | 'whipped_cream';
  toppings: string[];
  message: string;
}

export interface CartItem {
  id: string;
  type: 'predefined' | 'custom';
  name: string;
  price: number;
  quantity: number;
  details?: string; // For custom cakes, a summary of choices
  image?: string;
}

export enum Page {
  HOME = 'HOME',
  MENU = 'MENU',
  CUSTOM = 'CUSTOM',
  ABOUT = 'ABOUT',
}

export interface AIResponse {
  suggestion: string;
  reasoning: string;
}
