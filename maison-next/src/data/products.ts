import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Midnight Silk Slip Dress',
    price: 450,
    category: 'dresses',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1200',
    inStock: true,
    description: 'Crafted from 100% pure Mulberry silk, this slip dress falls elegantly, offering a fluid silhouette that whispers luxury. Perfect for evening affairs or layered for daytime sophistication.',
  },
  {
    id: 'p2',
    name: 'Structured Leather Tote',
    price: 890,
    category: 'bags',
    image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=1200',
    inStock: true,
    description: 'A masterpiece of Italian craftsmanship. This structured tote is made from full-grain calf leather, featuring minimalist hardware and a spacious suede-lined interior.',
  },
  {
    id: 'p3',
    name: 'Oversized Wool Blazer',
    price: 620,
    category: 'outerwear',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=1200',
    inStock: true,
    description: 'Redefine power dressing with this perfectly tailored oversized blazer. Woven from superfine merino wool, it offers a dramatic shoulder and effortless drape.',
  },
  {
    id: 'p4',
    name: 'Sculptural Heel Mules',
    price: 540,
    category: 'shoes',
    image: 'https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&q=80&w=1200',
    inStock: true,
    description: 'An architectural approach to footwear. These mules feature a hand-carved sculptural heel and ultra-soft nappa leather straps for unparalleled comfort and style.',
  },
];
