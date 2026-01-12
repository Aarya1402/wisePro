import { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import NewsList from "../../components/news/NewsList";
import { fetchHeadlines } from "../../api/news.api";
import styles from "./NewsPage.module.css";

export default function NewsPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      try {
        const res = await fetchHeadlines();
        setNews(res.data);
      } catch (err) {
        console.error("Failed to load news", err);
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, []);

  return (
    <DashboardLayout header="Market News">
      <div className={styles.page}>
        <h2 className={styles.title}>Market News</h2>
        <p className={styles.subtitle}>
          Latest financial and market updates
        </p>

        <NewsList news={news} loading={loading} />
      </div>
    </DashboardLayout>
  );
}
