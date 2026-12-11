import { Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'kitchen-accessories',
    slug: 'kitchen-accessories',
    name: 'Kitchen Accessories',
    tagline: 'Precision culinary tools & daily kitchen essentials',
    description: 'Elevate your food preparation and kitchen hygiene with our high-grade mandolines, peelers, hand choppers, and scouring sponges designed for everyday durability.',
    image: '/Final-Approve-Product-Images/Bruno-Kitchen-Master-1001.jpg',
    itemCount: 5,
    subcategories: [
      'Food Prep & Slicing',
      'Peelers',
      'Choppers',
      'Kitchen Sponges',
      'Knives & Cutlery',
    ],
  },
  {
    id: 'cleaning-accessories',
    slug: 'cleaning-accessories',
    name: 'Cleaning Accessories',
    tagline: 'Streak-free window wipers & specialized baby feeder brushes',
    description: 'From precision silicone glass squeegees with spray dispensers to rotating teat and bottle brushes, discover tools that make cleaning effortless and spotless.',
    image: '/Final-Approve-Product-Images/Wiper-Spray-4500.jpg',
    itemCount: 12,
    subcategories: [
      'Wiper',
      'Feeder Brush',
    ],
  },
  {
    id: 'bath-accessories',
    slug: 'bath-accessories',
    name: 'Bath Accessories',
    tagline: 'Spa-quality loofahs, ergonomic back sticks, belts & soap cases',
    description: 'Transform your daily shower and sanitation routines with dual-loop back scrubbers, high-density exfoliating mesh loofahs, crystal soap cases, and wooden bath wands.',
    image: '/Final-Approve-Product-Images/Bath-Ball-12-Pack-Mix-88.jpg',
    itemCount: 30,
    subcategories: [
      'Soap Case',
      'Bath Ball',
      'Bath Stick',
      'Bath Belt',
    ],
  },
  {
    id: 'laundry-accessories',
    slug: 'laundry-accessories',
    name: 'Laundry Accessories',
    tagline: 'Heavy-duty weather-proof clothes clips & rotating hanging dryers',
    description: 'Keep your garments secure and neatly dried with high-tension rust-resistant pegs, 360-degree rotating flower airers, and compact folding space-saving racks.',
    image: '/Final-Approve-Product-Images/Cloth-Hanger-Flower-Small-1941.jpg',
    itemCount: 21,
    subcategories: [
      'Cloth Clip',
      'Cloth Hanger',
    ],
  },
  {
    id: 'sprayers-and-pumps',
    slug: 'sprayers-and-pumps',
    name: 'Sprayers & Pumps',
    tagline: 'Continuous trigger spray guns & cosmetic lotion dispenser pumps',
    description: 'Industrial and cosmetic lotion dispenser pumps in 24mm & 28mm specifications (plain and shiny gold), plus heavy-duty adjustable trigger spray guns.',
    image: '/Final-Approve-Product-Images/Trigger-Spray-Gun.jpg',
    itemCount: 5,
    subcategories: [
      'Pumps',
      'Sprays',
    ],
  },
  {
    id: 'filament',
    slug: 'filament',
    name: 'Filament',
    tagline: 'Premium synthetic brush monofilaments, PET fibers & broom bristles',
    description: 'High-tensile virgin polymers, flagged and unflagged synthetic monofilaments, and heat-resistant PET brush bristles crafted for broom and brush manufacturing.',
    image: '/placeholder-grey.svg',
    itemCount: 0,
    subcategories: [
      'Broom Monofilaments',
      'Flagged Brush Filaments',
      'Industrial PET Bristles',
      'Synthetic Polymer Fibers',
    ],
  },
];

export const getCategoryBySlug = (slug: string): Category | undefined => {
  // Support legacy slugs & common aliases for robust backward compatibility
  const normalized = slug.toLowerCase();
  if (normalized === 'cleaning-products' || normalized === 'cleaning-accessories') {
    return categories.find(c => c.slug === 'cleaning-accessories');
  }
  if (normalized === 'bathroom-accessories' || normalized === 'bath-accessories') {
    return categories.find(c => c.slug === 'bath-accessories');
  }
  if (normalized === 'spearers-and-pumps' || normalized === 'sprayers-pumps' || normalized === 'sprayers-and-pumps') {
    return categories.find(c => c.slug === 'sprayers-and-pumps');
  }
  return categories.find(c => c.slug === normalized);
};
