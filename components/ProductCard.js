import { memo, useState } from 'react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

const ProductCard = memo(function ProductCard({ product }) {
  const { dispatch, items } = useCart();
  const [added, setAdded] = useState(false);
  const inCart = items.some(i => i.id === product.id);

  const handleAdd = (e) => {
    e.preventDefault();
    dispatch({ type: 'ADD', item: { id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail } });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const stars = Math.round(product.rating);

  return (
    <Link href={`/products/${product.id}`} className={styles.card}>
      <div className={styles.imgWrap}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className={styles.img}
          loading="lazy"
        />
        <span className={styles.category}>{product.category}</span>
        {product.discountPercentage > 10 && (
          <span className={styles.discount}>-{Math.round(product.discountPercentage)}%</span>
        )}
      </div>
      <div className={styles.body}>
        <p className={styles.brand}>{product.brand || product.category}</p>
        <h3 className={styles.title}>{product.title}</h3>
        <div className={styles.rating}>
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={i < stars ? styles.starFilled : styles.star}>★</span>
          ))}
          <span className={styles.ratingNum}>({product.rating})</span>
        </div>
        <div className={styles.footer}>
          <div>
            <p className={styles.price}>${product.price}</p>
            {product.discountPercentage > 0 && (
              <p className={styles.original}>${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}</p>
            )}
          </div>
          <button
            className={`${styles.addBtn} ${inCart || added ? styles.addBtnActive : ''}`}
            onClick={handleAdd}
          >
            {added ? '✓' : inCart ? '✓ Ditambahkan' : '+'}
          </button>
        </div>
      </div>
    </Link>
  );
});

export default ProductCard;
