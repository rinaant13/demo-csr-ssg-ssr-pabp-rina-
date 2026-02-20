import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span className={styles.rina}>Rina</span>
          <span className={styles.logoLog}>Natalia</span>
        </Link>

        <button className={styles.burger} onClick={() => setMenuOpen(v => !v)} aria-label="Menu">
          <span className={menuOpen ? styles.burgerLineOpen : styles.burgerLine} />
          <span className={menuOpen ? styles.burgerLineMid : styles.burgerLine} />
          <span className={menuOpen ? styles.burgerLineOpen : styles.burgerLine} />
        </button>

        <ul className={`${styles.links} ${menuOpen ? styles.linksOpen : ''}`}>
          <li><Link href="/" className={styles.link} onClick={() => setMenuOpen(false)}>Beranda</Link></li>
          <li><Link href="/products" className={styles.link} onClick={() => setMenuOpen(false)}>Produk</Link></li>
          <li><Link href="/recipes" className={styles.link} onClick={() => setMenuOpen(false)}>Inspirasi</Link></li>
          <li><Link href="/about" className={styles.link} onClick={() => setMenuOpen(false)}>Tentang</Link></li>
          <li>
            <Link href="/cart" className={styles.cartBtn} onClick={() => setMenuOpen(false)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              Keranjang
              {count > 0 && <span className={styles.badge}>{count}</span>}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
