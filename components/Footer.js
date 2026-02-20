import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.rina}></span><span className={styles.logoLog}>Rina Natalia</span>
          <p>Menemukan produk & inspirasi lainnya</p>
        </div>
        <div className={styles.links}>
          <h4>Halaman</h4>
          <ul>
            <li><a href="/">Beranda</a></li>
            <li><a href="/products">Produk</a></li>
            <li><a href="/recipes">Inspirasi</a></li>
            <li><a href="/about">Tentang</a></li>
          </ul>
        </div>
        <div className={styles.links}>
          <h4>Tech Stack</h4>
          <ul>
            <li>Next.js 14</li>
            <li>SSR · CSR · SSG</li>
            <li>Context API</li>
            <li>DummyJSON API</li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>© 2026 Rina Natalia · Dibuat dengan Next.js</p>
      </div>
    </footer>
  );
}
