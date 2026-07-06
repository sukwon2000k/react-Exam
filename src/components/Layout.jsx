import "./css/Layout.css";
import { Outlet, useNavigate } from "react-router";

import Header from "./Header.jsx";
import Sidebar from "./Sidebar.jsx";
import PopularPosts from "./PopularPosts.jsx";
import NewsArticles from "./NewsArticles.jsx";

export default function Layout({
  categories,
  selectedCategory,
  onSelectCategory,
  searchKeyword,
  onSubmitSearch,
  onClearSearch,
  recentSearches,
  popularKeywords,
  popularPosts,
  newsArticles,
  theme,
  onToggleTheme,
  onResetBoardView,
}) {
  const navigate = useNavigate();

  function handleSelectCategory(category) {
    onSelectCategory(category);
    navigate("/");
  }

  function handleLogoClick() {
    onResetBoardView();
    navigate("/");
  }

  function handleHeaderSearch(keyword) {
    onSubmitSearch(keyword);
    navigate("/");
  }

  return (
    <div className={`app-shell ${theme === "black" ? "theme-black" : "theme-light"}`}>
      <Header
        theme={theme}
        onToggleTheme={onToggleTheme}
        onLogoClick={handleLogoClick}
        showSearch
        searchKeyword={searchKeyword}
        onSubmitSearch={handleHeaderSearch}
        onClearSearch={onClearSearch}
        recentSearches={recentSearches}
        popularKeywords={popularKeywords}
      />

      <div className="layout-grid">
        <Sidebar
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />

        <main className="main-area">
          <Outlet />
        </main>

        <aside className="right-area">
          <NewsArticles articles={newsArticles} />
          <PopularPosts posts={popularPosts} />
        </aside>
      </div>
    </div>
  );
}
