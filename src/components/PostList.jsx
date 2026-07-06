import { Link } from "react-router";
import "./css/PostList.css";

export default function PostList({ posts }) {
  if (posts.length === 0) {
    return <p>조건에 맞는 게시글이 없습니다.</p>;
  }

  return (
    <table className="board-table">
      <thead>
        <tr>
          <th>번호</th>
          <th>분류</th>
          <th>제목</th>
          <th>작성자</th>
          <th>작성일</th>
          <th>조회수</th>
          <th>좋아요</th>
        </tr>
      </thead>
      <tbody>
        {posts.map((post) => (
          <tr key={post.no}>
            <td>{post.no}</td>
            <td>{post.category}</td>
            <td>
              <Link to={`/view/${post.no}`}>{post.title}</Link>
              {post.comments.length > 0 && <span> [{post.comments.length}]</span>}
            </td>
            <td>{post.writer}</td>
            <td>{post.createdAt}</td>
            <td>{post.views}</td>
            <td>{post.likes}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
