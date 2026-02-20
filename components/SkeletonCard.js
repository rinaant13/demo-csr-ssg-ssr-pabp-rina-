import styles from './SkeletonCard.module.css';

export default function SkeletonCard() {
  return (
    <div className={styles.card}>
      <div className={`${styles.img} skeleton`} />
      <div className={styles.body}>
        <div className={`${styles.line} ${styles.short} skeleton`} />
        <div className={`${styles.line} skeleton`} />
        <div className={`${styles.line} ${styles.mid} skeleton`} />
        <div className={styles.footer}>
          <div className={`${styles.price} skeleton`} />
          <div className={`${styles.btn} skeleton`} />
        </div>
      </div>
    </div>
  );
}
