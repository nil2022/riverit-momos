export type ProductCategory = 'veg' | 'chicken';

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  pieces: number;
  price: number;
  description: string;
  image: string;
  hasLandedMomo?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 0,
    name: 'Classic steamed',
    category: 'veg',
    pieces: 6,
    price: 129,
    description: 'Soft folds, colourful vegetables, and a little chilli kick.',
    image: '/assets/plate-landing.webp',
    hasLandedMomo: true,
  },
  {
    id: 1,
    name: 'Golden fried',
    category: 'veg',
    pieces: 6,
    price: 159,
    description: 'A golden crunch with a comforting vegetable centre.',
    image: '/assets/fried.webp',
  },
  {
    id: 2,
    name: 'Smoky tandoori',
    category: 'veg',
    pieces: 6,
    price: 189,
    description: 'Spiced, smoky and made for the red chilli dip.',
    image: '/assets/tandoori.webp',
  },
  {
    id: 3,
    name: 'Chicken steamed',
    category: 'chicken',
    pieces: 6,
    price: 169,
    description: 'Tender chicken filling tucked into delicate folds.',
    image: '/assets/chicken.webp',
  },
  {
    id: 4,
    name: 'Chicken fried',
    category: 'chicken',
    pieces: 6,
    price: 199,
    description: 'Crisp on the outside. A savoury chicken centre.',
    image: '/assets/fried.webp',
  },
  {
    id: 5,
    name: 'Chilli gravy',
    category: 'chicken',
    pieces: 6,
    price: 219,
    description: 'Chicken momos dressed in a bold chilli sauce.',
    image: '/assets/gravy.webp',
  },
];

export function formatMoney(amount: number): string {
  return `₹${amount}`;
}
