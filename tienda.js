// Filtro y orden de productos de una tienda online

const productos = [
  { nombre: 'Camiseta', precio: 15, categoria: 'Ropa' },
  { nombre: 'Laptop', precio: 800, categoria: 'Electrónica' },
  { nombre: 'Libro', precio: 12, categoria: 'Educación' },
  { nombre: 'Zapatos', precio: 50, categoria: 'Ropa' },
  { nombre: 'Celular', precio: 600, categoria: 'Electrónica' },
  { nombre: 'Audífonos', precio: 85, categoria: 'Electrónica' },
  { nombre: 'Cuaderno', precio: 5, categoria: 'Educación' }
];

// 1. filter: productos de menos de $100
const baratos = productos.filter((p) => p.precio < 100);
console.log('Productos de menos de $100:');
console.table(baratos);

// 2. sort: ordenados por nombre (copiamos para no cambiar el original)
const ordenados = [...baratos].sort((a, b) => a.nombre.localeCompare(b.nombre));
console.log('Ordenados alfabéticamente:');
console.table(ordenados);

// 3. map: solo los nombres
const nombres = ordenados.map((p) => p.nombre);
console.log('Solo los nombres:', nombres);

// --- Extras (opcional) ---

// reduce: cuánto cuesta comprar todos los productos baratos
const total = baratos.reduce((suma, p) => suma + p.precio, 0);
console.log(`Total de los productos baratos: $${total}`);

// some: ¿hay algo de Electrónica por menos de $100?
const hayElectronicaBarata = baratos.some((p) => p.categoria === 'Electrónica');
console.log('¿Hay electrónica de menos de $100?', hayElectronicaBarata);

// every: ¿todos los productos cuestan más de $1?
console.log('¿Todos cuestan más de $1?', productos.every((p) => p.precio > 1));

// includes: ¿está el Libro en la lista de nombres?
console.log('¿Está el Libro?', nombres.includes('Libro'));

// find: el primer producto de Ropa
console.log('Primer producto de Ropa:', productos.find((p) => p.categoria === 'Ropa'));
