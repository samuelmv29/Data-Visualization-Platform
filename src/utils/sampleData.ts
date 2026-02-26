import type { DataRow } from '../types';

const categories = ['Electronics', 'Clothing', 'Food', 'Books', 'Sports', 'Home'];
const regions = ['North', 'South', 'East', 'West'];
const months = [
  '2024-01', '2024-02', '2024-03', '2024-04', '2024-05', '2024-06',
  '2024-07', '2024-08', '2024-09', '2024-10', '2024-11', '2024-12',
];

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateSalesData(count: number = 500): DataRow[] {
  const rows: DataRow[] = [];
  for (let i = 0; i < count; i++) {
    const unitPrice = rand(5, 200);
    const quantity = rand(1, 50);
    rows.push({
      id: i + 1,
      date: `${months[rand(0, 11)]}-${String(rand(1, 28)).padStart(2, '0')}`,
      category: categories[rand(0, categories.length - 1)],
      region: regions[rand(0, regions.length - 1)],
      product: `Product ${rand(1, 50)}`,
      unitPrice,
      quantity,
      revenue: unitPrice * quantity,
      cost: Math.round(unitPrice * quantity * (0.4 + Math.random() * 0.3)),
      rating: Math.round((2 + Math.random() * 3) * 10) / 10,
    });
  }
  return rows;
}

export function generatePopulationData(): DataRow[] {
  const countries = [
    { name: 'China', pop: 1412, continent: 'Asia' },
    { name: 'India', pop: 1408, continent: 'Asia' },
    { name: 'USA', pop: 332, continent: 'N. America' },
    { name: 'Indonesia', pop: 274, continent: 'Asia' },
    { name: 'Pakistan', pop: 225, continent: 'Asia' },
    { name: 'Brazil', pop: 214, continent: 'S. America' },
    { name: 'Nigeria', pop: 211, continent: 'Africa' },
    { name: 'Bangladesh', pop: 166, continent: 'Asia' },
    { name: 'Russia', pop: 146, continent: 'Europe' },
    { name: 'Mexico', pop: 130, continent: 'N. America' },
    { name: 'Japan', pop: 126, continent: 'Asia' },
    { name: 'Germany', pop: 84, continent: 'Europe' },
    { name: 'UK', pop: 67, continent: 'Europe' },
    { name: 'France', pop: 65, continent: 'Europe' },
    { name: 'Italy', pop: 60, continent: 'Europe' },
  ];
  return countries.map((c, i) => ({
    rank: i + 1,
    country: c.name,
    population_millions: c.pop,
    continent: c.continent,
    gdp_per_capita: rand(1000, 65000),
    life_expectancy: Math.round((55 + Math.random() * 30) * 10) / 10,
  }));
}
