import { useState } from 'react';
import { useRouter } from 'next/router';
import { useCart } from '../../context/CartContext';
import styles from '../../styles/ProductDetail.module.css';

// SSR - Server-Side Rendering
export async function getServerSideProps({ params }) {
  try {
    const res = await fetch(`https://dummyjson.com/products/${params.id}`);
    if (!res.ok) return { notFound: true };
    const product = await res.json();
    return { props: { product } };
  } catch {
    return { notFound: true };
  }
}

export default function ProductDetail({ product }) {
  const { dispatch, items } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [tab, setTab] = useState('description');
  const [added, setAdded] = useState(false);

  const inCart = items.some(i => i.id === product.id);
  const stars = Math.round(product.rating);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      dispatch({ type: 'ADD', item: { id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail } });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const imgs = product.images?.length > 0 ? product.images : [product.thumbnail];

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.breadcrumb}>
          <button onClick={() => router.back()} className={styles.back}>← Kembali</button>
          <span className={styles.breadSep}>/</span>
          <span className={styles.breadCat}>{product.category}</span>
          <span className={styles.breadSep}>/</span>
          <span className={styles.breadCurrent}>{product.title}</span>
        </div>

        <div className={styles.ssrBadge}>
          <span className="badge">⚡ Server-Side Rendered</span>
          <span className={styles.ssrNote}>Halaman ini dirender di server pada setiap permintaan agar data selalu terbaru</span>
        </div>

        <div className={styles.grid}>
          {/* Gallery */}
          <div className={styles.gallery}>
            <div className={styles.mainImg}>
              <img src={imgs[activeImg]} alt={product.title} className={styles.img} />
            </div>
            {imgs.length > 1 && (
              <div className={styles.thumbs}>
                {imgs.slice(0, 6).map((img, i) => (
                  <button
                    key={i}
                    className={`${styles.thumb} ${activeImg === i ? styles.thumbActive : ''}`}
                    onClick={() => setActiveImg(i)}
                  >
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className={styles.info}>
            <div className={styles.meta}>
              <span className="badge badge-warm">{product.category}</span>
              {product.brand && <span className={styles.brand}>{product.brand}</span>}
            </div>

            <h1 className={styles.title}>{product.title}</h1>

            <div className={styles.rating}>
              <div className={styles.stars}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} style={{ color: i < stars ? '#E8B84B' : '#ddd', fontSize: 18 }}>★</span>
                ))}
              </div>
              <span className={styles.ratingVal}>{product.rating}</span>
              <span className={styles.ratingCount}>({product.reviews?.length || 0} reviews)</span>
            </div>

            <div className={styles.pricing}>
              <span className={styles.price}>${product.price}</span>
              {product.discountPercentage > 0 && (
                <>
                  <span className={styles.original}>${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}</span>
                  <span className={styles.saving}>Save {Math.round(product.discountPercentage)}%</span>
                </>
              )}
            </div>

            <div className={styles.stockInfo}>
              <span className={product.stock > 10 ? styles.inStock : styles.lowStock}>
                {product.stock > 10 ? '✓ Stok Tersedia' : `⚠ Hanya ${product.stock} tersisa`}
              </span>
            </div>

            {/* Qty */}
            <div className={styles.qtyRow}>
              <label className={styles.qtyLabel}>Jumlah</label>
              <div className={styles.qtyControl}>
                <button className={styles.qtyBtn} onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span className={styles.qtyVal}>{qty}</span>
                <button className={styles.qtyBtn} onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
              </div>
            </div>

            <div className={styles.actions}>
              <button className={`btn btn-primary ${styles.addBtn} ${added ? styles.addBtnSuccess : ''}`} onClick={handleAdd}>
                {added ? '✓ Ditambahkan ke Keranjang!' : inCart ? '+ Tambah Lagi' : 'Tambah ke Keranjang'}
              </button>
              <button className="btn btn-outline" onClick={() => router.push('/cart')}>Lihat Keranjang</button>
            </div>

            {/* Details */}
            <div className={styles.details}>
              {[
                ['SKU', product.sku],
                ['Berat', `${product.weight}g`],
                ['Dimensi', product.dimensions ? `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm` : 'N/A'],
                ['Garansi', product.warrantyInformation],
                ['Pengiriman', product.shippingInformation],
                ['Pengembalian', product.returnPolicy],
              ].filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className={styles.detailRow}>
                  <span className={styles.detailKey}>{k}</span>
                  <span className={styles.detailVal}>{v}</span>
                </div>
              ))}
            </div>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className={styles.tags}>
                {product.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          <div className={styles.tabBar}>
            {['description', 'reviews'].map(t => (
              <button key={t} className={`${styles.tabBtn} ${tab === t ? styles.tabBtnActive : ''}`} onClick={() => setTab(t)}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          {tab === 'description' && (
            <div className={styles.tabContent}>
              <p className={styles.desc}>{product.description}</p>
              <div className={styles.availability}>
                <h4>Status Ketersediaan</h4>
                <p>{product.availabilityStatus}</p>
              </div>
            </div>
          )}

          {tab === 'reviews' && (
            <div className={styles.reviewsList}>
              {product.reviews?.length > 0 ? product.reviews.map((r, i) => (
                <div key={i} className={styles.review}>
                  <div className={styles.reviewHeader}>
                    <div className={styles.avatar}>{r.reviewerName[0]}</div>
                    <div>
                      <p className={styles.reviewerName}>{r.reviewerName}</p>
                      <div className={styles.reviewStars}>
                        {Array.from({ length: 5 }).map((_, j) => (
                          <span key={j} style={{ color: j < r.rating ? '#E8B84B' : '#ddd', fontSize: 14 }}>★</span>
                        ))}
                      </div>
                    </div>
                    <span className={styles.reviewDate}>{new Date(r.date).toLocaleDateString()}</span>
                  </div>
                  <p className={styles.reviewComment}>{r.comment}</p>
                </div>
              )) : <p className={styles.noReviews}>No reviews yet.</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
