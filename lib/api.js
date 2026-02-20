const BASE = 'https://dummyjson.com';

export async function getProducts(limit = 20, skip = 0) {
  const res = await fetch(`${BASE}/products?limit=${limit}&skip=${skip}`);
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function getProduct(id) {
  const res = await fetch(`${BASE}/products/${id}`);
  if (!res.ok) throw new Error('Failed to fetch product');
  return res.json();
}

export async function getCategories() {
  const res = await fetch(`${BASE}/products/categories`);
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
}

export async function getProductsByCategory(category) {
  const res = await fetch(`${BASE}/products/category/${category}`);
  if (!res.ok) throw new Error('Failed to fetch products by category');
  return res.json();
}

export async function searchProducts(query) {
  const res = await fetch(`${BASE}/products/search?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error('Failed to search');
  return res.json();
}

export async function getRecipes(limit = 6) {
  const res = await fetch(`${BASE}/recipes?limit=${limit}`);
  if (!res.ok) throw new Error('Failed to fetch recipes');
  return res.json();
}
