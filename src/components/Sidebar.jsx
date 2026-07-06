import "./css/Sidebar.css";

export default function Sidebar({ categories, selectedCategory, onSelectCategory }) {
  function handleCategoryClick(event, category) {
    event.preventDefault();
    onSelectCategory(category);
  }

  return (
    <aside className="sidebar-area">
      <h2>게시판</h2>

      <nav className="sidebar-nav" aria-label="게시판 목록">
        <ul className="sidebar-category-list">
          {categories.map((category) => (
            <li key={category}>
              <a
                className="sidebar-category-link"
                href="/"
                aria-current={selectedCategory === category ? "page" : undefined}
                onClick={(event) => handleCategoryClick(event, category)}
              >
                {category}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="section-box">
        <h2>설정</h2>
        <p>화면 설정은 CSS 작업 단계에서 연결하면 됩니다.</p>
      </section>
    </aside>
  );
}
