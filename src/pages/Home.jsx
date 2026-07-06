import "../components/css/Home.css";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import PostList from "../components/PostList.jsx";

const POSTS_PER_PAGE = 10;

function containsKeyword(post, keyword) {
  if (!keyword) {
    return true;
  }

  const targetText = [
    post.title,
    post.writer,
    post.content,
    post.category,
    ...post.hashtags,
  ]
    .join(" ")
    .toLowerCase();

  return targetText.includes(keyword.toLowerCase());
}

export default function Home({
  posts,
  selectedCategory,
  searchKeyword,
  onSelectCategory,
}) {
  const [sortOption, setSortOption] = useState("latest");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchKeyword, sortOption]);

  const filteredPosts = useMemo(() => {
    const categoryFilteredPosts = posts.filter((post) => {
      if (selectedCategory === "전체게시판") {
        return true;
      }

      return post.category === selectedCategory;
    });

    const keywordFilteredPosts = categoryFilteredPosts.filter((post) =>
      containsKeyword(post, searchKeyword)
    );

    return [...keywordFilteredPosts].sort((a, b) => {
      if (sortOption === "views") {
        return b.views - a.views;
      }

      if (sortOption === "likes") {
        return b.likes - a.likes;
      }

      return b.no - a.no;
    });
  }, [posts, selectedCategory, searchKeyword, sortOption]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  function handlePageChange(page) {
    setCurrentPage(page);
  }

  return (
    <section className="page-box home-page">
      <header className="page-header-box home-hero">
        <span className="page-eyebrow">Community Board</span>
        <h1>전체게시판</h1>
        <p>
          현재 분류는 <strong>{selectedCategory}</strong>이고, 검색어는 <strong>{searchKeyword || "없음"}</strong>입니다.
        </p>
      </header>

      <section className="section-box post-list-section">
        <div className="post-list-top-row">
          <div className="post-list-title-area">
            <span className="section-eyebrow">Posts</span>
            <h2>게시글 목록</h2>
            <p>
              게시글은 한 페이지에 {POSTS_PER_PAGE}개씩 보입니다. 현재 {currentPage} / {totalPages} 페이지입니다.
            </p>
          </div>

          <div className="post-list-control-area">
            <Link className="write-post-link text-link-button" to="/write">
              게시글 작성
            </Link>

            <label className="sort-select-label">
              <span>정렬</span>
              <select
                value={sortOption}
                onChange={(event) => setSortOption(event.target.value)}
              >
                <option value="latest">최신순</option>
                <option value="views">조회수순</option>
                <option value="likes">좋아요순</option>
              </select>
            </label>
          </div>
        </div>

        {(selectedCategory !== "전체게시판" || searchKeyword) && (
          <div className="board-filter-notice">
            <span>현재 조건으로 게시글을 보고 있습니다.</span>
            <button
              className="text-action-button"
              type="button"
              onClick={() => {
                onSelectCategory("전체게시판");
              }}
            >
              전체게시판으로 보기
            </button>
          </div>
        )}

        <PostList posts={currentPosts} />

        <nav className="pagination-box" aria-label="게시글 페이지">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                className="pagination-text-button"
                key={page}
                type="button"
                aria-current={currentPage === page ? "page" : undefined}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            )
          )}
        </nav>
      </section>
    </section>
  );
}
