import { useState } from 'react';
import styles from '../styles/Recipes.module.css';

// SSG - Static Site Generation
export async function getStaticProps() {
  try {
    const res = await fetch('https://dummyjson.com/recipes?limit=30');
    const data = await res.json();
    return {
      props: { recipes: data.recipes },
      revalidate: 86400, // revalidate daily
    };
  } catch {
    return { props: { recipes: [] } };
  }
}

export default function Recipes({ recipes }) {
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('all');
  const [activeRecipe, setActiveRecipe] = useState(null);

  const filtered = recipes.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(search.toLowerCase());
    const matchDiff = difficulty === 'all' || r.difficulty.toLowerCase() === difficulty;
    return matchSearch && matchDiff;
  });

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <span className="badge">Static Site Generation</span>
          <h1 className={styles.title}>Inspirasi Resep</h1>
          <p className={styles.sub}>Diperbarui setiap hari dengan ISR</p>
        </div>

        <div className={styles.controls}>
          <input
            className={styles.search}
            placeholder="Cari resep atau jenis masakan..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className={styles.diffBtns}>
            {['all', 'easy', 'medium', 'hard'].map(d => (
              <button
                key={d}
                className={`${styles.diffBtn} ${difficulty === d ? styles.diffBtnActive : ''}`}
                onClick={() => setDifficulty(d)}
              >
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <span style={{ fontSize: 48 }}>🍴</span>
            <h3>Tidak ditemukan</h3>
          </div>
        ) : (
          <div className={styles.grid}>
            {filtered.map(recipe => (
              <div
                key={recipe.id}
                className={styles.card}
                onClick={() => setActiveRecipe(activeRecipe?.id === recipe.id ? null : recipe)}
              >
                <div className={styles.cardImg}>
                  <img src={recipe.image} alt={recipe.name} loading="lazy" />
                  <span className={`${styles.diffBadge} ${styles[recipe.difficulty?.toLowerCase()]}`}>
                    {recipe.difficulty}
                  </span>
                </div>
                <div className={styles.cardBody}>
                  <span className={styles.cuisine}>{recipe.cuisine}</span>
                  <h3 className={styles.cardTitle}>{recipe.name}</h3>
                  <div className={styles.cardMeta}>
                    <span>⏱ {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min</span>
                    <span>🍽 {recipe.servings} servings</span>
                    <span>⭐ {recipe.rating}</span>
                  </div>
                  <div className={styles.tags}>
                    {recipe.tags?.slice(0, 3).map(tag => <span key={tag} className="tag">{tag}</span>)}
                  </div>
                </div>

                {/* Expandable detail */}
                {activeRecipe?.id === recipe.id && (
                  <div className={styles.expanded} onClick={e => e.stopPropagation()}>
                    <div className={styles.section}>
                      <h4>Bahan-bahan</h4>
                      <ul className={styles.ingredientList}>
                        {recipe.ingredients?.map((ing, i) => <li key={i}>{ing}</li>)}
                      </ul>
                    </div>
                    <div className={styles.section}>
                      <h4>Langkah-langkah</h4>
                      <ol className={styles.instructions}>
                        {recipe.instructions?.map((step, i) => <li key={i}>{step}</li>)}
                      </ol>
                    </div>
                    <div className={styles.nutrition}>
                      <h4>Informasi Gizi (per porsi)</h4>
                      <div className={styles.nutritionGrid}>
                        {recipe.caloriesPerServing && <div className={styles.nutItem}><strong>{recipe.caloriesPerServing}</strong><span>kcal</span></div>}
                      </div>
                    </div>
                  </div>
                )}

                <button className={styles.toggle}>
                  {activeRecipe?.id === recipe.id ? '▲ Tutup' : '▼ Lihat Resep'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
