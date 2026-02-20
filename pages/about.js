import styles from '../styles/About.module.css';

export async function getStaticProps() {
  return { props: {} };
}

export default function About() {
  const tech = [
    { name: 'Next.js 14', desc: 'Framework React dengan pages router', icon: '▲' },
    { name: 'SSG', desc: 'Halaman Beranda & Resep dibuat statis dengan ISR', icon: '📄' },
    { name: 'SSR', desc: 'Detail produk dirender di server pada setiap permintaan', icon: '⚡' },
    { name: 'CSR', desc: 'Daftar produk dengan pencarian & filter secara dinamis', icon: '🔄' },
    { name: 'Context API', desc: 'State keranjang dibagikan ke seluruh halaman', icon: '🛒' },
    { name: 'Memoization', desc: 'useMemo untuk mengoptimalkan pengurutan produk', icon: '🧠' },
    { name: 'Lazy Loading', desc: 'Gambar dimuat bertahap menggunakan loading="lazy"', icon: '🖼' },
    { name: 'Error Handling', desc: 'Penanganan error per halaman dan fitur coba ulang', icon: '🛡' },
  ];

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.hero}>
          <span className="badge">Tentang Aplikasi</span>
          <h1 className={styles.title}>Aplikasi Demo Next.js</h1>
          <p className={styles.desc}>
            Aplikasi penjelajahan produk dan konten inspirasi
            yang dibangun untuk mendemonstrasikan tiga teknik rendering utama
            pada Next.js, yaitu SSG, SSR, dan CSR, serta penerapan manajemen state
            dan optimasi performa.
          </p>
        </div>

        <div className={styles.techGrid}>
          {tech.map(t => (
            <div key={t.name} className={styles.techCard}>
              <span className={styles.techIcon}>{t.icon}</span>
              <div>
                <h3>{t.name}</h3>
                <p>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.renderingSection}>
          <h2>Peta Strategi Rendering</h2>
          <div className={styles.renderGrid}>
            {[
              { type: 'SSG', color: 'var(--chambray)', pages: ['/ (Beranda)', '/Inspirasi', '/Tentang'], desc: 'Dibangun saat proses build. Cepat, dapat di-cache CDN, dan mendukung ISR.' },
              { type: 'SSR', color: 'var(--espresso)', pages: ['/products/[id]'], desc: 'Dirender pada setiap permintaan sehingga data selalu terbaru dan ramah SEO.' },
              { type: 'CSR', color: 'var(--clay)', pages: ['/products (list)'], desc: 'Data diambil di browser untuk mendukung pencarian, filter, dan pagination secara langsung.' },
            ].map(r => (
              <div key={r.type} className={styles.renderCard} style={{ borderTopColor: r.color }}>
                <h3 style={{ color: r.color }}>{r.type}</h3>
                <ul className={styles.pageList}>
                  {r.pages.map(p => <li key={p}><code>{p}</code></li>)}
                </ul>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.apiSection}>
          <h2>Sumber Data</h2>
          <div className={styles.apiCard}>
            <div className={styles.apiIcon}>🌐</div>
            <div>
              <h3>DummyJSON API</h3>
              <p>API publik gratis yang menyediakan data produk, resep, pengguna,
                 dan lainnya. Digunakan sebagai sumber data dinamis pada aplikasi ini.</p>
              <a href="https://dummyjson.com" target="_blank" rel="noopener noreferrer" className={styles.apiLink}>
                dummyjson.com →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
