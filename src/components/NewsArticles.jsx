import "./css/NewsArticles.css";

export default function NewsArticles({ articles }) {
  return (
    <section className="right-box news-articles">
      <h2>뉴스/기사</h2>

      <ul>
        {articles.map((article) => (
          <li key={article.id}>
            <strong>{article.title}</strong>
            <p>{article.source}</p>
            <p>{article.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
