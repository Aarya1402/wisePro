import styles from "./news.module.css";

export default function NewsCard({ item }) {
  return (
    <article
      className={styles.card}
      onClick={() => window.open(item.url, "_blank")}
    >
      {item.image && (
        <img
          src={item.image}
          alt={item.headline}
          className={styles.image}
        />
      )}

      <div className={styles.content}>
        <h3 className={styles.headline}>{item.headline}</h3>

        <p className={styles.description}>
          {item.description}
        </p>

        <div className={styles.meta}>
          <span>{item.source}</span>
          <span>
            {new Date(item.publishedAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </article>
  );
}
