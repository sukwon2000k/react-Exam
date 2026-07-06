import "./css/Header.css";
import { useNavigate } from "react-router";
import SearchBox from "./SearchBox.jsx";

export default function Header({
  theme,
  onToggleTheme,
  onLogoClick,
  showSearch = true,
  searchKeyword,
  onSubmitSearch,
  onClearSearch,
  recentSearches,
  popularKeywords,
}) {
  const navigate = useNavigate();
  const themeLabel = theme === "light" ? "Light" : "Black";
  const nextThemeLabel = theme === "light" ? "Black 모드로 전환" : "Light 모드로 전환";

  return (
    <header className="site-header">
      <div className="header-logo-area">
        <button className="logo-button" type="button" onClick={onLogoClick}>
          자유게시판
        </button>
        <p className="theme-caption">현재 모드: {themeLabel}</p>
      </div>

      {showSearch && (
        <SearchBox
          searchKeyword={searchKeyword}
          onSubmitSearch={onSubmitSearch}
          onClearSearch={onClearSearch}
          recentSearches={recentSearches}
          popularKeywords={popularKeywords}
        />
      )}

      <nav className="header-nav" aria-label="상단 메뉴">
        <button className="text-nav-button" type="button" onClick={onLogoClick}>
          전체게시판
        </button>
        <button className="text-nav-button" type="button" onClick={() => navigate("/write")}>
          글쓰기
        </button>
        <button className="text-nav-button" type="button" onClick={() => navigate("/myinfo")}>
          내정보
        </button>
        <button
          className="text-nav-button theme-toggle-button"
          type="button"
          onClick={onToggleTheme}
          aria-label={nextThemeLabel}
        >
          {themeLabel}
        </button>
      </nav>
    </header>
  );
}
