import Link from 'next/link';
import { getProducts } from '../lib/api';
import ProductCard from '../components/ProductCard';
import styles from '../styles/Home.module.css';

// SSG - Static Site Generation
export async function getStaticProps() {
  try {
    const data = await getProducts(8, 0);
    return {
      props: { featuredProducts: data.products },
      revalidate: 3600, // ISR: revalidate every hour
    };
  } catch {
    return { props: { featuredProducts: [] } };
  }
}

export default function Home({ featuredProducts }) {
  return (
    <div>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className="badge">Produk Terbaru ✦</span>
          <h1 className={styles.heroTitle}>
            <em>Lifestyle</em> dan
            <br />
            Inspirasi Platform
          </h1>
          <p className={styles.heroSub}>
           Platform gaya hidup yang menggabungkan katalog produk, konten inspirasi, serta fitur checkout sederhana untuk mensimulasikan alur transaksi pengguna. 
          </p>
          <div className={styles.heroBtns}>
            <Link href="/products" className="btn btn-primary">Belanja Sekarang →</Link>
            <Link href="/recipes" className="btn btn-outline">Lihat Inspirasi</Link>
          </div>
          <div className={styles.heroMeta}>
            <div className={styles.metaItem}>
              <strong>SSG</strong><span>Halaman Beranda</span>
            </div>
            <div className={styles.metaDivider} />
            <div className={styles.metaItem}>
              <strong>SSR</strong><span>Detail Produk</span>
            </div>
            <div className={styles.metaDivider} />
            <div className={styles.metaItem}>
              <strong>CSR</strong><span>Pencarian & Filter</span>
            </div>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.blob1} />
          <div className={styles.blob2} />
          <div className={styles.heroCard}>
            <div className={styles.heroCardInner}>
              <span style={{ fontSize: 64 }}>🛍️</span>
              <h3>Produk Terpilih</h3>
              <p>Produk pilihan terbaik untuk Anda</p>
            </div>
          </div>
          <div className={styles.floatBadge1}><span>100+</span> Produk</div>
          <div className={styles.floatBadge2}>⭐ Rating Terbaik</div>
        </div>
      </section>

      {/* Features */}
      <section className={styles.features}>
        <div className="container">
          <div className={styles.featureGrid}>
            {[
              { icon: '🚀', title: 'Server-Side Rendering', desc: 'Halaman detail produk dirender di server untuk SEO dan data yang selalu terbaru.' },
              { icon: '⚡', title: 'Static Site Generation', desc: 'Halaman beranda dibuat saat proses build sehingga cepat dan mudah di-cache' },
              { icon: '🔄', title: 'Client-Side Rendering', desc: 'Fitur pencarian dan filter berjalan secara dinamis di sisi client.' },
              { icon: '🛒', title: 'Context State', desc: 'Keranjang belanja dikelola menggunakan React Context API antar halaman' },
            ].map(f => (
              <div key={f.title} className={styles.featureCard}>
                <span className={styles.featureIcon}>{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.featured}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className="badge badge-warm">Static Site Generation</span>
              <h2 className={styles.sectionTitle}>Produk Unggulan</h2>
              <p className={styles.sectionSub}>Dibangun saat proses build · Mendukung ISR</p>
            </div>
            <Link href="/products" className="btn btn-outline">Lihat Semua →</Link>
          </div>
          <div className={styles.grid}>
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaInner}>
            <h2>Siap menjelajahi lebih banyak?</h2>
            <p>Jelajahi inspirasi, temukan produk populer, dan buat keranjang belanja Anda.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/recipes" className="btn btn-primary">Jelajahi Inspirasi</Link>
              <Link href="/products" className="btn" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff' }}>Semua Produk</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
