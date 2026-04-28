export const WHATSAPP_NUMBER = "5491123862693";
export const WHATSAPP_DISPLAY = "+54 9 11 2386-2693";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola Digers! Quiero hacer un pedido"
)}`;

export type Burger = {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  prices: { simple: number; doble: number; triple: number };
  badge?: string;
  accent: string;
};

export const burgers: Burger[] = [
  {
    id: "cheese",
    name: "Cheese",
    description: "El clásico que nunca falla. Cheddar fundido y cebolla picada.",
    ingredients: ["Cheddar", "Cebolla picada", "Ketchup", "Mostaza"],
    prices: { simple: 12000, doble: 14000, triple: 16500 },
    accent: "from-amber-300 to-orange-400",
    badge: "Clásico",
  },
  {
    id: "bacon",
    name: "Bacon",
    description: "Doble ahumado con cebolla crispy y barbacoa casera.",
    ingredients: ["Cheddar", "Bacon", "Cebolla crispy", "Barbacoa"],
    prices: { simple: 12500, doble: 15000, triple: 18000 },
    accent: "from-orange-400 to-red-500",
    badge: "Top ventas",
  },
  {
    id: "biggers",
    name: "Biggers",
    description: "La firma de la casa con nuestra salsa Digers secreta.",
    ingredients: ["Cheddar", "Lechuga", "Cebolla picada", "Pepinillos", "Salsa Digers"],
    prices: { simple: 12000, doble: 14500, triple: 17000 },
    accent: "from-lime-300 to-emerald-500",
    badge: "La firma",
  },
  {
    id: "american",
    name: "American",
    description: "Al estilo diner americano, fresca y completa.",
    ingredients: ["Cheddar", "Lechuga", "Tomate", "Mayonesa", "Pepinillos"],
    prices: { simple: 12500, doble: 15000, triple: 18000 },
    accent: "from-yellow-300 to-amber-500",
  },
  {
    id: "oklahoma",
    name: "Oklahoma",
    description: "Fried onion smasheada directo con la carne. Pura tradición.",
    ingredients: ["Cheddar", "Cebolla fina smasheada con la carne"],
    prices: { simple: 12000, doble: 14500, triple: 17000 },
    accent: "from-orange-500 to-rose-600",
    badge: "Fried Onion",
  },
];

export const drinks = [
  { name: "Pepsi", price: 2500 },
  { name: "Pepsi Light", price: 2500 },
  { name: "Seven Up", price: 2500 },
  { name: "Mirinda", price: 2500 },
];

export const extras = [
  { name: "Papas Fritas", price: 3500 },
  { name: "Bacon", price: 1500 },
  { name: "Pepinillos", price: 1000 },
  { name: "Carne y Cheddar", price: 3500 },
  { name: "Dip de Aderezo", price: 1000 },
];

export const deliveryZones = [
  "San Fernando Centro",
  "Victoria",
  "Virreyes",
  "Beccar",
  "Tigre Centro",
];

export const schedule = [
  { days: "Miércoles y Jueves", hours: "19:00 – 23:00" },
  { days: "Viernes a Domingo", hours: "19:00 – 00:00" },
];

export const stats = [
  { number: "2023", label: "Desde" },
  { number: "5", label: "Smashes de autor" },
  { number: "5", label: "Zonas de envío" },
  { number: "100%", label: "Carne fresca" },
];

export function formatPrice(n: number) {
  return n.toLocaleString("es-AR");
}
