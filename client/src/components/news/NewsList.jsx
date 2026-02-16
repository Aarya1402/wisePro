import styles from './news.module.css';
import NewsCard from './NewsCard';
import NewsSkeleton from './NewsSkeleton';

export default function NewsList({ news, loading }) {
  if (loading) {
    return (
      <div className={styles.grid}>
        {Array.from({ length: 6 }).map((_, i) => (
          <NewsSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {news.map((item) => (
        <NewsCard key={item.url} item={item} />
      ))}
    </div>
  );
}
