import "../components/css/View.css";
import { useEffect, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router";
import CommentBox from "../components/CommentBox.jsx";

export default function View({
  posts,
  onIncreaseView,
  onLike,
  onDelete,
  onAddComment,
}) {
  const { no } = useParams();
  const navigate = useNavigate();
  const didCountView = useRef(false);

  const postNo = Number(no);
  const post = posts.find((item) => item.no === postNo);

  useEffect(() => {
    if (!post || didCountView.current) {
      return;
    }

    onIncreaseView(post.no);
    didCountView.current = true;
  }, [post, onIncreaseView]);

  if (!post) {
    return (
      <section className="page-box view-page">
        <h1>게시글을 찾을 수 없습니다.</h1>
        <Link className="text-link-button" to="/">
          목록으로 돌아가기
        </Link>
      </section>
    );
  }

  function handleDelete() {
    const confirmed = window.confirm("게시글을 삭제하시겠습니까?");

    if (!confirmed) {
      return;
    }

    onDelete(post.no);
    navigate("/");
  }

  return (
    <article className="page-box view-page">
      <header className="page-header-box view-hero">
        <div className="view-hero-main">
          <p className="detail-category">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="detail-meta-line">
            {post.writer} · 작성일 {post.createdAt}
            {post.updatedAt ? ` · 수정일 ${post.updatedAt}` : ""}
          </p>
        </div>

        <dl className="detail-stat-grid" aria-label="게시글 통계">
          <div>
            <dt>조회수</dt>
            <dd>{post.views}</dd>
          </div>
          <div>
            <dt>좋아요</dt>
            <dd>{post.likes}</dd>
          </div>
          <div>
            <dt>댓글</dt>
            <dd>{post.comments.length}</dd>
          </div>
        </dl>
      </header>

      <section className="detail-card detail-content-card">
        <h2>게시글 내용</h2>
        <p className="post-content">{post.content}</p>
      </section>

      <div className="detail-support-grid">
        <section className="detail-card">
          <h2>해시태그</h2>
          {post.hashtags.length === 0 ? (
            <p className="helper-text">해시태그가 없습니다.</p>
          ) : (
            <ul className="tag-list">
              {post.hashtags.map((tag) => (
                <li key={tag}>#{tag}</li>
              ))}
            </ul>
          )}
        </section>

        <section className="detail-card">
          <h2>첨부파일</h2>
          <p className="helper-text">{post.attachmentName || "첨부파일이 없습니다."}</p>
        </section>

        <section className="detail-card">
          <h2>작성 옵션</h2>
          <dl className="toolkit-info-list">
            <div>
              <dt>글씨 크기</dt>
              <dd>{post.editorOptions.fontSize}</dd>
            </div>
            <div>
              <dt>색상</dt>
              <dd>{post.editorOptions.color}</dd>
            </div>
          </dl>
        </section>
      </div>

      <nav className="action-box detail-action-box" aria-label="게시글 작업">
        <button className="text-action-button" type="button" onClick={() => onLike(post.no)}>
          좋아요
        </button>
        <Link className="text-link-button" to={`/edit/${post.no}`}>
          수정
        </Link>
        <button className="danger-text-button" type="button" onClick={handleDelete}>
          삭제
        </button>
        <Link className="text-link-button" to="/">
          목록
        </Link>
      </nav>

      <CommentBox
        postNo={post.no}
        comments={post.comments}
        onAddComment={onAddComment}
      />
    </article>
  );
}
