import Link from 'next/link';
import { useCart } from '../context/CartContext';
import styles from '../styles/Cart.module.css';

export default function Cart() {
  const { items, total, count, dispatch } = useCart();

  if (count === 0) {
    return (
      <div className={styles.empty}>
        <span style={{ fontSize: 72 }}>🛒</span>
        <h2>Keranjang Belanja Kosong</h2>
        <p>Temukan berbagai produk menarik dan tambahkan ke keranjang Anda.</p>
        <Link href="/products" className="btn btn-primary">Lihat Produk →</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Keranjang Belanja</h1>
          <span className={styles.count}>{count} item{count !== 1 ? 's' : ''}</span>
        </div>

        <div className={styles.layout}>
          <div className={styles.items}>
            {items.map(item => (
              <div key={item.id} className={styles.item}>
                <div className={styles.itemImg}>
                  <img src={item.thumbnail} alt={item.title} />
                </div>
                <div className={styles.itemInfo}>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.itemPrice}>${item.price}</p>
                </div>
                <div className={styles.itemControls}>
                  <div className={styles.qty}>
                    <button onClick={() => dispatch({ type: 'DECREMENT', id: item.id })} className={styles.qtyBtn}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => dispatch({ type: 'INCREMENT', id: item.id })} className={styles.qtyBtn}>+</button>
                  </div>
                  <p className={styles.itemTotal}>${(item.price * item.qty).toFixed(2)}</p>
                  <button className={styles.removeBtn} onClick={() => dispatch({ type: 'REMOVE', id: item.id })}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.summary}>
            <h2>Ringkasan Pesanan</h2>
            <div className={styles.summaryRows}>
              <div className={styles.summaryRow}>
                <span>Subtotal ({count} items)</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Pengiriman</span>
                <span className={styles.free}>Free</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '16px' }}>
              Checkout
            </button>
            <button className={styles.clearBtn} onClick={() => dispatch({ type: 'CLEAR' })}>
              Kosongkan Keranjang
            </button>
            <Link href="/products" className={styles.continueBtn}>← Lanjutkan Belanja</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
