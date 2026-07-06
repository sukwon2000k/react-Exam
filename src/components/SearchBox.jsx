import "./css/SearchBox.css";
import { useEffect, useState } from "react";

export default function SearchBox({
  searchKeyword,
  onSubmitSearch,
  onClearSearch,
  recentSearches,
  popularKeywords,
}) {
  const [inputValue, setInputValue] = useState(searchKeyword);
  const [isSuggestionOpen, setIsSuggestionOpen] = useState(false);

  useEffect(() => {
    setInputValue(searchKeyword);
  }, [searchKeyword]);

  function handleSubmit(event) {
    event.preventDefault();
    onSubmitSearch(inputValue);
    setIsSuggestionOpen(false);
  }

  function handleSelectKeyword(keyword) {
    setInputValue(keyword);
    onSubmitSearch(keyword);
    setIsSuggestionOpen(false);
  }

  function handleClear() {
    setInputValue("");
    onClearSearch();
    setIsSuggestionOpen(false);
  }

  return (
    <section className="search-area">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="search"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          onFocus={() => setIsSuggestionOpen(true)}
          placeholder="검색어를 입력하세요"
        />
        <button className="primary-action-button" type="submit">
          검색
        </button>
        <button className="secondary-action-button" type="button" onClick={handleClear}>
          초기화
        </button>
      </form>

      {isSuggestionOpen && (
        <div className="search-suggestion-box">
          <section className="section-box">
            <h3>인기 검색어</h3>
            <ul>
              {popularKeywords.map((keyword) => (
                <li key={keyword}>
                  <button
                    className="keyword-text-button"
                    type="button"
                    onClick={() => handleSelectKeyword(keyword)}
                  >
                    #{keyword}
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="section-box">
            <h3>최근 검색어</h3>
            {recentSearches.length === 0 ? (
              <p>최근 검색어가 없습니다.</p>
            ) : (
              <ul>
                {recentSearches.map((keyword) => (
                  <li key={keyword}>
                    <button
                      className="keyword-text-button"
                      type="button"
                      onClick={() => handleSelectKeyword(keyword)}
                    >
                      #{keyword}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <button
            className="text-action-button search-close-button"
            type="button"
            onClick={() => setIsSuggestionOpen(false)}
          >
            닫기
          </button>
        </div>
      )}
    </section>
  );
}
