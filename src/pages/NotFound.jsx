import "../components/css/NotFound.css";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="page-box not-found-page">
      <h1>페이지를 찾을 수 없습니다.</h1>
      <p>주소를 다시 확인하세요.</p>
      <Link className="text-link-button" to="/">전체게시판으로 이동</Link>
    </section>
  );
}
