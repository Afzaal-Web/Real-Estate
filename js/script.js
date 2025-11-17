// Data source
const properties = [
  {
    id: 1,
    title: "1 Kanal Modern House - DHA Phase 6 Block A",
    priceValue: 95000000,
    location: "Block A, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 5,
    bathrooms: 6,
    area: "1 Kanal",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1600585153820-18a20b7a888f?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1505692794403-34d4982bd1ef?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Contemporary elevation, basement home theater, and landscaped lawn.",
  },
  {
    id: 2,
    title: "10 Marla Corner House - DHA Phase 6 Block D",
    priceValue: 52000000,
    location: "Block D, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 4,
    bathrooms: 5,
    area: "10 Marla",
    image: "https://images.unsplash.com/photo-1600585153820-18a20b7a888f?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1600585153820-18a20b7a888f?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1560184897-c2f0a1d39d87?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Prime corner, Spanish elevation, near main boulevard.",
  },
  {
    id: 3,
    title: "1 Kanal Residential Plot - DHA Phase 6 Block H",
    priceValue: 47000000,
    location: "Block H, DHA Phase 6, Lahore",
    type: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    area: "1 Kanal",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Facing park, near commercial, ideal for construction.",
  },
  {
    id: 4,
    title: "2 Kanal Luxury Mansion - DHA Phase 6 Block L",
    priceValue: 210000000,
    location: "Block L, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 6,
    bathrooms: 8,
    area: "2 Kanal",
    image: "https://images.unsplash.com/photo-1505692794403-34d4982bd1ef?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1505692794403-34d4982bd1ef?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Designer-built, elevator, pool, and double-height lobby.",
  },
  {
    id: 5,
    title: "10 Marla Brand New House - DHA Phase 6 Block J",
    priceValue: 48000000,
    location: "Block J, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 4,
    bathrooms: 5,
    area: "10 Marla",
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1560184897-c2f0a1d39d87?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Solid construction, imported fittings, near school and park.",
  },
  {
    id: 6,
    title: "1 Kanal Corner Plot - DHA Phase 6 Block N",
    priceValue: 56000000,
    location: "Block N, DHA Phase 6, Lahore",
    type: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    area: "1 Kanal",
    image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Corner + facing park, near mosque and commercial hub.",
  },
  {
    id: 7,
    title: "5 Marla House - DHA Phase 6 Block F",
    priceValue: 28000000,
    location: "Block F, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 3,
    bathrooms: 4,
    area: "5 Marla",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Stylish house, excellent location, near park.",
  },
  {
    id: 8,
    title: "2 Kanal Residential Plot - DHA Phase 6 Block K",
    priceValue: 125000000,
    location: "Block K, DHA Phase 6, Lahore",
    type: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    area: "2 Kanal",
    image: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Main road approach, wide frontage.",
  },
  {
    id: 9,
    title: "1 Kanal Designer House - DHA Phase 6 Block M",
    priceValue: 88000000,
    location: "Block M, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 5,
    bathrooms: 6,
    area: "1 Kanal",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Modern design, imported fittings, prime location.",
  },
  {
    id: 10,
    title: "10 Marla Plot - DHA Phase 6 Block G",
    priceValue: 25000000,
    location: "Block G, DHA Phase 6, Lahore",
    type: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    area: "10 Marla",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Near park, school, and main road.",
  },
  {
    id: 11,
    title: "5 Marla House - DHA Phase 6 Block E",
    priceValue: 26000000,
    location: "Block E, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 3,
    bathrooms: 4,
    area: "5 Marla",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Stylish design, excellent interior work.",
  },
  {
    id: 12,
    title: "2 Kanal Farmhouse Plot - DHA Phase 6 Block R",
    priceValue: 130000000,
    location: "Block R, DHA Phase 6, Lahore",
    type: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    area: "2 Kanal",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Ideal farmhouse land, wide approach.",
  },
  {
    id: 13,
    title: "1 Kanal House - DHA Phase 6 Block B",
    priceValue: 76000000,
    location: "Block B, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 5,
    bathrooms: 6,
    area: "1 Kanal",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1505692794403-34d4982bd1ef?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Beautiful elevation, spacious rooms, prime location.",
  },
   {
    id: 14,
    title: "10 Marla Corner House - DHA Phase 6 Block C",
    priceValue: 49000000,
    location: "Block C, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 4,
    bathrooms: 5,
    area: "10 Marla",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Corner location, modern design, excellent construction.",
  },
  {
    id: 15,
    title: "1 Kanal Plot - DHA Phase 6 Block P",
    priceValue: 45000000,
    location: "Block P, DHA Phase 6, Lahore",
    type: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    area: "1 Kanal",
    image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Park facing, prime location.",
  },
  {
    id: 16,
    title: "2 Kanal Modern Villa - DHA Phase 6 Block Q",
    priceValue: 200000000,
    location: "Block Q, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 6,
    bathrooms: 7,
    area: "2 Kanal",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1505692794403-34d4982bd1ef?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Luxury villa, swimming pool, Italian interior.",
  },
  {
    id: 17,
    title: "5 Marla House - DHA Phase 6 Block T",
    priceValue: 27000000,
    location: "Block T, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 3,
    bathrooms: 4,
    area: "5 Marla",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Affordable option, stylish design, near park.",
  },
  {
    id: 18,
    title: "1 Kanal Plot - DHA Phase 6 Block S",
    priceValue: 48000000,
    location: "Block S, DHA Phase 6, Lahore",
    type: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    area: "1 Kanal",
    image: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Near school, mosque, and commercial zone.",
  },
  {
    id: 19,
    title: "10 Marla House - DHA Phase 6 Block U",
    priceValue: 46000000,
    location: "Block U, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 4,
    bathrooms: 5,
    area: "10 Marla",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1600585153820-18a20b7a888f?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Elegant design, imported fittings, best location.",
  },
  {
    id: 20,
    title: "2 Kanal Residential Plot - DHA Phase 6 Block V",
    priceValue: 140000000,
    location: "Block V, DHA Phase 6, Lahore",
    type: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    area: "2 Kanal",
    image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Wide road, prime location, park facing.",
  },
  {
    id: 21,
    title: "1 Kanal Brand New House - DHA Phase 6 Block W",
    priceValue: 90000000,
    location: "Block W, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 5,
    bathrooms: 6,
    area: "1 Kanal",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Beautiful elevation, imported woodwork, spacious rooms.",
  },
  {
    id: 22,
    title: "5 Marla House - DHA Phase 6 Block X",
    priceValue: 25000000,
    location: "Block X, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 3,
    bathrooms: 4,
    area: "5 Marla",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Stylish small house, best for small family.",
  },
  {
    id: 23,
    title: "1 Kanal Plot - DHA Phase 6 Block Y",
    priceValue: 47000000,
    location: "Block Y, DHA Phase 6, Lahore",
    type: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    area: "1 Kanal",
    image: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Ideal for investment, park facing.",
  },
  {
    id: 24,
    title: "2 Kanal Mansion - DHA Phase 6 Block Z",
    priceValue: 190000000,
    location: "Block Z, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 6,
    bathrooms: 7,
    area: "2 Kanal",
    image: "https://images.unsplash.com/photo-1505692794403-34d4982bd1ef?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1505692794403-34d4982bd1ef?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Palatial house, swimming pool, Italian kitchen.",
  },
  {
    id: 25,
    title: "10 Marla Plot - DHA Phase 6 Block AA",
    priceValue: 26000000,
    location: "Block AA, DHA Phase 6, Lahore",
    type: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    area: "10 Marla",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Best investment, near park and commercial.",
  },
  {
    id: 26,
    title: "1 Kanal Modern House - DHA Phase 6 Block BB",
    priceValue: 94000000,
    location: "Block BB, DHA Phase 6, Lahore",
    type: "House",
    bedrooms: 5,
    bathrooms: 6,
    area: "1 Kanal",
    image: "https://images.unsplash.com/photo-1600585153820-18a20b7a888f?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1600585153820-18a20b7a888f?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=70"
    ],
    description: "Elegant, fully furnished, ready to move in.",
  }
];


// Helpers
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const params = new URLSearchParams(location.search);

function formatPrice(num){
  return `PKR ${num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

function createPropertyCard(p){
  const el = document.createElement('a');
  
  el.href = `property.php?id=${p.id}`;

  el.className = 'card property-card';
  el.innerHTML = `
    <div class="media"><img src="${p.image}" alt="${p.title}"></div>
    <div class="content">
      <h3 class="title">${p.title}</h3>
      <div class="price">${formatPrice(p.priceValue)}</div>
      <div class="meta">
        <span><i class="fa-solid fa-location-dot"></i> ${p.location}</span>
        <span><i class="fa-solid fa-bed"></i> ${p.bedrooms} bd</span>
        <span><i class="fa-solid fa-bath"></i> ${p.bathrooms} ba</span>
        <span><i class="fa-solid fa-vector-square"></i> ${p.area}</span>
      </div>
      <div class="actions">
        <span class="chip"><i class="fa-solid fa-house"></i> ${p.type}</span>
        <span class="chip"><i class="fa-solid fa-arrow-right"></i> View</span>
      </div>
    </div>`;
  return el;
}


function syncYear(){
  const y = new Date().getFullYear();
  $$('#year').forEach(n=>n.textContent = y);
}

function setupNav(){
  const btn = $('#hamburger');
  const nav = $('#mainNav');
  if(btn && nav){
    btn.addEventListener('click',()=>{
      nav.classList.toggle('show');
      btn.classList.toggle('open');
    });
  }
}

function setupScrollTop(){
  const btn = $('#scrollTop');
  if(!btn) return;
  const toggle = () => {
    if(window.scrollY > 300) btn.classList.add('show'); else btn.classList.remove('show');
  };
  window.addEventListener('scroll', toggle); toggle();
  btn.addEventListener('click', ()=>window.scrollTo({top:0,behavior:'smooth'}));
}

// Home page
function initHome(){
  const grid = $('#featuredGrid');
  if(!grid) return;
  const featured = properties.slice(0,3);
  featured.forEach(p=>grid.appendChild(createPropertyCard(p)));

  const form = $('#homeSearchForm');
  form?.addEventListener('submit',(e)=>{
    // Let it navigate but preserve inputs as query params
    // Already configured via action, inputs will be appended automatically
  });
}

// Listings page
function applyFilters(){
  const q = ($('#filterLocation')?.value || '').trim().toLowerCase();
  const selectedTypeRadio = document.querySelector('input[name="filterTypeRadio"]:checked');
  const type = (selectedTypeRadio?.value || '').trim();
  const max = Number($('#filterPrice')?.value || 0);
  return properties.filter(p=>{
    const matchQ = !q || p.location.toLowerCase().includes(q) || p.title.toLowerCase().includes(q);
    const matchT = !type || p.type === type;
    const matchP = !max || p.priceValue <= max;
    return matchQ && matchT && matchP;
  });
}

function hydrateFiltersFromQuery(){
  const q = params.get('q') || '';
  const type = params.get('type') || '';
  const price = params.get('price') || '';
  const loc = $('#filterLocation'); if(loc) loc.value = q;
  // Set radios from query
  const radios = document.querySelectorAll('input[name="filterTypeRadio"]');
  if (radios.length) {
    radios.forEach(r => { r.checked = (r.value === type) || (type === '' && r.value === ''); });
  }
  const p = $('#filterPrice'); if(p) p.value = price;
}

function initListings(){
  const grid = $('#listingsGrid');
  if(!grid) return;
  hydrateFiltersFromQuery();
  const render = () => {
    grid.innerHTML = '';
    const results = applyFilters();
    if(results.length === 0){
      const empty = document.createElement('div');
      empty.className = 'card content';
      empty.style.padding = '16px';
      empty.textContent = 'No properties match your filters.';
      grid.appendChild(empty);
      return;
    }
    results.forEach(p=>grid.appendChild(createPropertyCard(p)));
  };
  render();
  ['filterLocation','filterPrice'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.addEventListener('input', render);
    if(el && el.tagName === 'SELECT') el.addEventListener('change', render);
  });
  // Listen to radio changes
  document.querySelectorAll('input[name="filterTypeRadio"]').forEach(r=>{
    r.addEventListener('change', render);
  });
  const clear = $('#clearFilters');
  clear?.addEventListener('click',()=>{
    ['filterLocation','filterPrice'].forEach(id=>{ const el = document.getElementById(id); if(el) el.value=''; });
    const radios = document.querySelectorAll('input[name="filterTypeRadio"]');
    radios.forEach(r=>{ r.checked = r.value === ''; });
    render();
    history.replaceState({},'',location.pathname);
  });
}

// Property page

function initProperty(){
  const container = $('#propertyDetails');
  if (!container) return; // 
  const id = Number(new URLSearchParams(location.search).get('id'));
  const prop = properties.find(p=>p.id===id) || properties[0];

  $('#crumbTitle').textContent = prop.title;
  $('#propTitle').textContent = prop.title;
  $('#propPrice').textContent = formatPrice(prop.priceValue);
  $('#propLocation').textContent = prop.location;
  $('#propBeds').textContent = String(prop.bedrooms);
  $('#propBaths').textContent = String(prop.bathrooms);
  $('#propArea').textContent = prop.area;
  $('#propDesc').textContent = prop.description;

  const main = $('#galleryMain');     // ✅ this is an <img>
  const thumbs = $('#galleryThumbs'); // thumbnails container

  if (main && thumbs && prop.images?.length) {
    // ✅ Set the first image in the main <img>
    main.src = prop.images[0];

    // Build thumbnails
    thumbs.innerHTML = '';
    prop.images.forEach((src, i) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = `${prop.title} - ${i+1}`;
      if (i === 0) img.classList.add('active');

      img.addEventListener('click', () => {
        // ✅ Swap the main image correctly
        main.src = src;

        // Active thumb highlight
        thumbs.querySelectorAll('img').forEach(t => t.classList.remove('active'));
        img.classList.add('active');
      });

      thumbs.appendChild(img);
    });
  }
}




// About page
function initAbout(){
  const grid = $('#teamGrid');
  if(!grid) return;
  const team = [
    {name:'Ahmed Khan', role:'Lead Agent',  id:'1547425260-76bcadfb4f2c'},
    {name:'Ayesha Malik', role:'Senior Agent', id:'1544005311-74b4fef2d2b8'},
    {name:'Hassan Ali', role:'Buyer Specialist', id:'1542157585-ef7a9a8fe8f3'},
    {name:'Fatima Zahra', role:'Listing Agent', id:'1544006659-f0b21884ce1d'},
    {name:'Usman Sheikh', role:'Marketing', id:'1544725176-7c40e5a2c9f8'},
    {name:'Zainab Noor', role:'Coordinator', id:'1524504388940-b1c1722653e1'},
    {name:'Bilal Ahmed', role:'Advisor', id:'1544723795-3fb6469f5b39'},
    {name:'Sana Riaz', role:'Agent', id:'1541534401786-2077eed87a5f'},
  ];
  team.forEach(m=>{
    const card = document.createElement('div');
    card.className='agent';
    const img = `https://images.unsplash.com/photo-${m.id}?auto=format&fit=crop&w=200&h=200&q=70`;
    card.innerHTML = `
      <img src="${img}" alt="${m.name}">
      <div><div style="font-weight:600">${m.name}</div><div style="color:#aab3da">${m.role}</div></div>
      <div class="agent-actions"><a class="btn" href="tel:03001234567"><i class="fa-solid fa-phone"></i> Contact</a></div>
    `;
    grid.appendChild(card);
  });
}

// Contact page
function initContact(){
  const form = $('#contactForm');
  if(!form) return;
  const name = $('#name');
  const email = $('#email');
  const message = $('#message');
  const errName = $('#errName');
  const errEmail = $('#errEmail');
  const errMessage = $('#errMessage');
  const success = $('#contactSuccess');
  const validate = () => {
    let ok = true; success.textContent='';
    if(!name.value.trim()){errName.textContent='Please enter your name.'; ok=false;} else errName.textContent='';
    const emailVal = email.value.trim();
    if(!emailVal){errEmail.textContent='Please enter your email.'; ok=false;}
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)){errEmail.textContent='Enter a valid email.'; ok=false;} else errEmail.textContent='';
    if(!message.value.trim()){errMessage.textContent='Please enter a message.'; ok=false;} else errMessage.textContent='';
    return ok;
  };
  form.addEventListener('submit',(e)=>{
    if(!validate()){
      e.preventDefault();
    }
  });
}

// Init common and page-specific logic
document.addEventListener('DOMContentLoaded', ()=>{
 
  syncYear();
  setupNav();
  setupScrollTop();
  initHome();
  initListings();
  initAbout();
  initContact();
  initProperty();
});

// Fallbacks for any broken Unsplash images
window.addEventListener('error', function(e){
  const target = e.target;
  if(target && target.tagName === 'IMG' && /images\.unsplash\.com/.test(target.src)){
    target.src = 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=800&q=60';
  }
}, true);


