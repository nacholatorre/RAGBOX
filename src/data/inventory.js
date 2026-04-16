// Product images from Wellspring (librería Marisa)
const IMG = {
  chomba: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/photoroom_20260313_001057-90984d3943d4dfdde017733714795899-1024-1024.webp",
  chomba_sizes: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/tabla-chomba1-ae930a89d75abaabe416938505921195-1024-1024.webp",
  camisa: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/photoroom_20260313_135223-fc25831b0676169ba217734209008309-1024-1024.webp",
  camisa_sizes: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/tabla-camisa1-118fd7d3c01f68749816938515320536-1024-1024.webp",
  jogging: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/photoroom_20260411_152426-2febe39072b36e5d6717759318947277-1024-1024.webp",
  jogging_sizes: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/tabla-pant-gris-jogg1-f84f317277072b8b3316950445772864-1024-1024.webp",
  sweater: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/photoroom_20260313_000857-f6f866a5e7f19bec6017733713577278-1024-1024.webp",
  sweater_sizes: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/tabla-sw1-8618b78a5a1beb844616938592505432-1024-1024.webp",
  polar: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/photoroom_20260312_235826-f3d269e9331dccdc9117733707191014-1024-1024.webp",
  polar_sizes: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/tabla-polar1-5525c8547439260c3016942088056571-1024-1024.webp",
  short: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/photoroom_20260313_132116-6ae5e291cdb818058817734189147106-1024-1024.webp",
  short_sizes: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/tabla-short1-ef18a768e4dda5ae1816929907671874-1024-1024.webp",
  rugby: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/photoroom_20260312_235049-8adaa738a710bc83b717733702612650-1024-1024.webp",
  calza: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/photoroom_20260312_070457-d24707a08cda30705d17733100134926-1024-1024.webp",
  calza_sizes: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/photoroom_20260312_070604-79cdb9a3a0f00568f917733100129618-1024-1024.webp",
  pollera_sizes: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/kilt-d513ef48e35cfdbe0216942001138241-1024-1024.webp",
  buzo_gym: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/photoroom_20260313_001551-9ef7d9fd7d2da83b3017733717815174-1024-1024.webp",
  buzo_gym_sizes: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/img_4416-389a29a7f97aec553d16970464439569-1024-1024.webp",
  medias: "https://acdn-us.mitiendanube.com/stores/001/764/491/products/photoroom_20260313_132817-f2fb273a7479ce47d217734193534327-1024-1024.webp",
};

export const inventory = [
  {
    id: "chomba",
    name: "Chomba",
    category: "Uniformes",
    image: IMG.chomba,
    sizeChart: IMG.chomba_sizes,
    variants: [
      { size: "4", price: 15000, stock: 7 },
      { size: "S", price: 15000, stock: 20 },
      { size: "M", price: 15000, stock: 5 },
      { size: "L", price: 15000, stock: 4 },
      { size: "XL", price: 15000, stock: 7 },
      { size: "XXL", price: 15000, stock: 9 }
    ]
  },
  {
    id: "camisa",
    name: "Camisas",
    category: "Formal",
    image: IMG.camisa,
    sizeChart: IMG.camisa_sizes,
    variants: [
      { size: "M", price: 18000, stock: 15 },
      { size: "L", price: 18000, stock: 15 },
      { size: "XL", price: 18000, stock: 15 }
    ]
  },
  {
    id: "jogging",
    name: "Joggings",
    category: "Deportivo",
    image: IMG.jogging,
    sizeChart: IMG.jogging_sizes,
    variants: [
      { size: "XL", price: 19500, stock: 5 },
      { size: "XXL", price: 19500, stock: 5 }
    ]
  },
  {
    id: "sweater",
    name: "Sweaters",
    category: "Abrigo",
    image: IMG.sweater,
    sizeChart: IMG.sweater_sizes,
    variants: [
      { size: "6", price: 15500, stock: 11 },
      { size: "8", price: 15500, stock: 10 },
      { size: "10", price: 16500, stock: 10 },
      { size: "12", price: 16500, stock: 8 },
      { size: "14", price: 18000, stock: 11 },
      { size: "16", price: 18000, stock: 7 },
      { size: "18/S", price: 19200, stock: 4 },
      { size: "M", price: 19200, stock: 6 },
      { size: "L", price: 20500, stock: 50 },
      { size: "XL", price: 20500, stock: 10 },
      { size: "XXL", price: 20500, stock: 15 }
    ]
  },
  {
    id: "polar",
    name: "Polars",
    category: "Abrigo",
    image: IMG.polar,
    sizeChart: IMG.polar_sizes,
    variants: [
      { size: "2", price: 19500, stock: 5 },
      { size: "4", price: 19500, stock: 10 },
      { size: "8", price: 22500, stock: 5 },
      { size: "L", price: 34300, stock: 4 },
      { size: "XL", price: 34300, stock: 3 }
    ]
  },
  {
    id: "short",
    name: "Shorts",
    category: "Deportivo",
    image: IMG.short,
    sizeChart: IMG.short_sizes,
    variants: [
      { size: "XXL", price: 14000, stock: 3 }
    ]
  },
  {
    id: "rugby",
    name: "Camisetas Rugby",
    category: "Deportivo",
    image: "/images/rugby_v2.png",
    variants: [
      { size: "8", price: 15500, stock: 10 },
      { size: "12", price: 15500, stock: 0 },
      { size: "14", price: 16500, stock: 5 },
      { size: "16", price: 16500, stock: 2 },
      { size: "S", price: 17600, stock: 16 },
      { size: "M", price: 17600, stock: 10 },
      { size: "XL", price: 19600, stock: 5 }
    ]
  },
  {
    id: "calza",
    name: "Calzas",
    category: "Deportivo",
    image: IMG.calza,
    sizeChart: IMG.calza_sizes,
    variants: [
      { size: "S", price: 7500, stock: 3 },
      { size: "M", price: 7500, stock: 4 }
    ]
  },
  // ─── REMERAS HOUSE (3 productos separados) ───
  {
    id: "remera-house-wind",
    name: "Remera House Wind",
    category: "Houses",
    image: "/images/house_wind.png",
    sizeChart: "/images/house_sizes.png",
    variants: [
      { size: "8", price: 10000, stock: 4 },
      { size: "16/XS", price: 10000, stock: 3 },
      { size: "S", price: 10000, stock: 9 },
      { size: "M", price: 10000, stock: 10 },
      { size: "L", price: 10000, stock: 9 }
    ]
  },
  {
    id: "remera-house-fire",
    name: "Remera House Fire",
    category: "Houses",
    image: "/images/house_fire.png",
    sizeChart: "/images/house_sizes.png",
    variants: [
      { size: "8", price: 10000, stock: 5 },
      { size: "16/XS", price: 10000, stock: 6 },
      { size: "S", price: 10000, stock: 18 },
      { size: "M", price: 10000, stock: 10 },
      { size: "L", price: 10000, stock: 18 }
    ]
  },
  {
    id: "remera-house-earth",
    name: "Remera House Earth",
    category: "Houses",
    image: "/images/house_earth.png",
    sizeChart: "/images/house_sizes.png",
    variants: [
      { size: "8", price: 10000, stock: 7 },
      { size: "16/XS", price: 10000, stock: 12 },
      { size: "S", price: 10000, stock: 10 },
      { size: "M", price: 10000, stock: 12 },
      { size: "L", price: 10000, stock: 22 }
    ]
  },
  {
    id: "pollera",
    name: "Pollera",
    category: "Formal",
    image: "/images/pollera.jpg",
    sizeChart: IMG.pollera_sizes,
    variants: [
      { size: "6", price: 24000, stock: 13 },
      { size: "8", price: 24000, stock: 0 },
      { size: "10", price: 24000, stock: 12 },
      { size: "12", price: 26000, stock: 10 },
      { size: "14", price: 26000, stock: 16 },
      { size: "16", price: 26000, stock: 10 },
      { size: "S/18", price: 29000, stock: 10 },
      { size: "M", price: 29000, stock: 14 },
      { size: "L", price: 29000, stock: 10 }
    ]
  },
  {
    id: "medias-formales",
    name: "Medias Formales",
    category: "Accesorios",
    image: IMG.medias,
    variants: [
      { size: "T2", price: 3500, stock: 20 },
      { size: "Rayas", price: 3500, stock: 20 },
      { size: "T4", price: 4000, stock: 20 },
      { size: "T5", price: 4000, stock: 20 }
    ]
  },
  {
    id: "medias-cancan",
    name: "Medias Can Can",
    category: "Accesorios",
    image: "/images/cancan.png",
    variants: [
      { size: "T2", price: 5000, stock: 20 },
      { size: "T3", price: 5000, stock: 20 },
      { size: "T4", price: 5000, stock: 20 }
    ]
  },
  {
    id: "cinturon",
    name: "Cinturón de Cuero",
    category: "Accesorios",
    image: "/images/cinturon.png",
    variants: [
      { size: "Único", price: 6000, stock: 20 }
    ]
  },
  {
    id: "buzo-gym",
    name: "Buzos Gym",
    category: "Deportivo",
    image: IMG.buzo_gym,
    sizeChart: IMG.buzo_gym_sizes,
    variants: [
      { size: "16", price: 24500, stock: 10 },
      { size: "S", price: 24500, stock: 10 },
      { size: "M", price: 24500, stock: 10 },
      { size: "L", price: 24500, stock: 10 },
      { size: "XL", price: 24500, stock: 10 },
      { size: "XXL", price: 24500, stock: 10 }
    ]
  },
  {
    id: "remera-hockey",
    name: "Remera Hockey",
    category: "Deportivo",
    image: IMG.rugby,
    variants: [
      { size: "16", price: 18000, stock: 6 },
      { size: "S", price: 18000, stock: 10 },
      { size: "M", price: 18000, stock: 10 }
    ]
  }
];
