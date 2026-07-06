import { Link } from "react-router";
import "./css/PopularPosts.css";

export default function PopularPosts({ posts }) {
  return (
    <section className="right-box popular-posts">
      <h2>오늘의 인기 게시글</h2>

      {posts.length === 0 ? (
        <p>인기 게시글이 없습니다.</p>
      ) : (
        <ol>
          {posts.map((post) => (
            <li key={post.no}>
              <Link to={`/view/${post.no}`}>{post.title}</Link>
              <span> 조회 {post.views} · 좋아요 {post.likes}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
