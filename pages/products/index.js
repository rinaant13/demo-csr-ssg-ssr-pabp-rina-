import { useState, useEffect, useCallback, useMemo } from 'react';
import ProductCard from '../../components/ProductCard';
import SkeletonCard from '../../components/SkeletonCard';
import styles from '../../styles/Products.module.css';

const CATEGORIES = ['all', 'smartphones', 'laptops', 'fragrances', 'skincare', 'groceries', 'home-decoration', 'furniture', 'tops', 'womens-dresses', 'mens-shirts', 'sunglasses', 'automotive', 'motorcycle', 'lighting'];

// CSR - Client-Side Rendering
export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('default');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const PER_PAGE = 12;

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const skip = (page - 1) * PER_PAGE;
      let url;
      if (search) {
        url = `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}&limit=${PER_PAGE}&skip=${skip}`;
      } else if (category !== 'all') {
        url = `https://dummyjson.com/products/category/${category}?limit=${PER_PAGE}&skip=${skip}`;
      } else {
        url = `https://dummyjson.com/products?limit=${PER_PAGE}&skip=${skip}`;
      }
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setProducts(data.products);
      setTotal(data.total);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [search, category, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Memoized sorted products
  const sorted = useMemo(() => {
    const arr = [...products];
    if (sort === 'price-asc') arr.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') arr.sort((a, b) => b.price - a.price);
    if (sort === 'rating') arr.sort((a, b) => b.rating - a.rating);
    return arr;
  }, [products, sort]);

  const totalPages = Math.ceil(total / PER_PAGE);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
    setCategory('all');
  };

  const handleCategory = (cat) => {
    setCategory(cat);
    setPage(1);
    setSearch('');
    setSearchInput('');
  };

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div>
            <span className="badge">Client-Side Rendering</span>
            <h1 className={styles.title}>Semua Produk</h1>
            <p className={styles.sub}>{total} produk · Pencarian & filter menggunakan CSR</p>
          </div>
        </div>

        {/* Search Bar */}
        <form className={styles.searchBar} onSubmit={handleSearch}>
          <div className={styles.searchWrap}>
            <svg className={styles.searchIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              className={styles.searchInput}
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              placeholder="Cari produk..."
            />
            {searchInput && (
              <button type="button" className={styles.clearBtn} onClick={() => { setSearchInput(''); setSearch(''); setPage(1); }}>✕</button>
            )}
          </div>
          <button type="submit" className="btn btn-primary">Cari</button>
        </form>

        <div className={styles.layout}>
          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.filterSection}>
              <h3>Kategori</h3>
              <ul className={styles.catList}>
                {CATEGORIES.map(cat => (
                  <li key={cat}>
                    <button
                      className={`${styles.catBtn} ${category === cat ? styles.catBtnActive : ''}`}
                      onClick={() => handleCategory(cat)}
                    >
                      {cat === 'all' ? 'Semua Produk' : cat.replace(/-/g, ' ')}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.filterSection}>
              <h3>Urutkan Berdasarkan</h3>
              <div className={styles.sortGroup}>
                {[['default', 'Default'], ['price-asc', 'Harga: Rendah → Tinggi'], ['price-desc', 'Harga: Tinggi → Rendah'], ['rating', 'Rating Terbaik']].map(([v, l]) => (
                  <label key={v} className={styles.radioLabel}>
                    <input type="radio" name="sort" value={v} checked={sort === v} onChange={() => setSort(v)} />
                    {l}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className={styles.main}>
            {error && (
              <div className={styles.error}>
                <span>⚠️ {error}</span>
                <button className="btn btn-outline" onClick={fetchProducts}>Coba Lagi</button>
              </div>
            )}

            <div className={styles.grid}>
              {loading
                ? Array.from({ length: PER_PAGE }).map((_, i) => <SkeletonCard key={i} />)
                : sorted.map(p => <ProductCard key={p.id} product={p} />)
              }
            </div>

            {!loading && sorted.length === 0 && !error && (
              <div className={styles.empty}>
                <span style={{ fontSize: 48 }}>🔍</span>
                <h3>Produk tidak ditemukan</h3>
                <p>Coba kata kunci atau kategori lain.</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && !loading && (
              <div className={styles.pagination}>
                <button className="btn btn-outline" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>← Sebelumnya</button>
                <div className={styles.pageNumbers}>
                  {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
                    const p = i + Math.max(1, page - 2);
                    if (p > totalPages) return null;
                    return (
                      <button
                        key={p}
                        className={`${styles.pageNum} ${page === p ? styles.pageNumActive : ''}`}
                        onClick={() => setPage(p)}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
                <button className="btn btn-outline" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Berikutnya →</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
