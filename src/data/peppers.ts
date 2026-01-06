export interface Pepper {
  id: string;
  name: string;
  minSHU: number;
  maxSHU: number;
  description: string;
  image?: string;
}

export const JALAPENO_SHU = 5000;

export const peppers: Pepper[] = [
  {
    id: "bell-pepper",
    name: "Bell Pepper",
    minSHU: 0,
    maxSHU: 0,
    description: "The mildest of them all. Sweet and crunchy with zero heat.",
  },
  {
    id: "banana-pepper",
    name: "Banana Pepper",
    minSHU: 0,
    maxSHU: 500,
    description: "A mild, tangy pepper often found in sandwiches and salads.",
  },
  {
    id: "poblano",
    name: "Poblano",
    minSHU: 1000,
    maxSHU: 1500,
    description: "A mild chili pepper originating from the state of Puebla, Mexico.",
  },
  {
    id: "jalapeno",
    name: "Jalapeño",
    minSHU: 2500,
    maxSHU: 8000,
    description: "The classic standard for spicy heat. Versatile and widely loved.",
  },
  {
    id: "serrano",
    name: "Serrano",
    minSHU: 10000,
    maxSHU: 23000,
    description: "Similar to jalapeños but smaller and noticeably hotter.",
  },
  {
    id: "cayenne",
    name: "Cayenne",
    minSHU: 30000,
    maxSHU: 50000,
    description: "Commonly used in dried powder form to add heat to dishes.",
  },
  {
    id: "thai-chili",
    name: "Thai Chili (Bird's Eye)",
    minSHU: 50000,
    maxSHU: 100000,
    description: "Small but mighty, a staple in Southeast Asian cuisine.",
  },
  {
    id: "habanero",
    name: "Habanero",
    minSHU: 100000,
    maxSHU: 350000,
    description: "A popular hot pepper known for its fruity, floral aroma and intense heat.",
  },
  {
    id: "scotch-bonnet",
    name: "Scotch Bonnet",
    minSHU: 100000,
    maxSHU: 350000,
    description: "Closely related to the habanero, essential in Caribbean cooking.",
  },
  {
    id: "ghost-pepper",
    name: "Ghost Pepper (Bhut Jolokia)",
    minSHU: 855000,
    maxSHU: 1041427,
    description: "Once the world's hottest pepper, famous for its slow-building, long-lasting heat.",
  },
  {
    id: "carolina-reaper",
    name: "Carolina Reaper",
    minSHU: 1400000,
    maxSHU: 2200000,
    description: "The former Guinness World Record holder. Wicked heat with a sweet undertone.",
  },
  {
    id: "pepper-x",
    name: "Pepper X",
    minSHU: 2693000,
    maxSHU: 2693000,
    description: "The current world's hottest pepper. Nuclear levels of heat.",
  },
];

export const getHeatIntensity = (shu: number) => {
  if (shu === 0) return { label: "Sweet", color: "text-blue-500", advice: "Enjoy the crunch!" };
  if (shu < 2500) return { label: "Mild", color: "text-green-500", advice: "A gentle tickle of heat." };
  if (shu < 30000) return { label: "Medium", color: "text-yellow-500", advice: "Classic spicy kick." };
  if (shu < 100000) return { label: "Hot", color: "text-orange-500", advice: "Starting to sweat? Keep some water nearby." };
  if (shu < 1000000) return { label: "Extra Hot", color: "text-red-500", advice: "Warning: Have milk ready!" };
  return { label: "Nuclear", color: "text-red-700", advice: "EXTREME HEAT! DO NOT ATTEMPT WITHOUT EXPERIENCE!" };
};

