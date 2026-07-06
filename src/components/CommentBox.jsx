import "./css/CommentBox.css";
import { useState } from "react";

export default function CommentBox({ postNo, comments, onAddComment }) {
  const [form, setForm] = useState({
    writer: "",
    content: "",
  });
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.writer.trim() || !form.content.trim()) {
      setErrorMessage("댓글 작성자와 내용을 모두 입력하세요.");
      return;
    }

    onAddComment(postNo, form);
    setForm({ writer: "", content: "" });
    setErrorMessage("");
  }

  return (
    <section className="section-box comment-box">
      <div className="comment-box-header">
        <h2>댓글</h2>
        <span>{comments.length}개</span>
      </div>

      {comments.length === 0 ? (
        <p className="comment-empty">아직 댓글이 없습니다.</p>
      ) : (
        <ul className="comment-list">
          {comments.map((comment) => (
            <li key={comment.id}>
              <div>
                <strong>{comment.writer}</strong>
                <span>{comment.createdAt}</span>
              </div>
              <p>{comment.content}</p>
            </li>
          ))}
        </ul>
      )}

      <form className="form-box comment-form" onSubmit={handleSubmit}>
        {errorMessage && <p className="form-message">{errorMessage}</p>}

        <label>
          댓글 작성자
          <input
            name="writer"
            value={form.writer}
            onChange={handleChange}
            placeholder="작성자"
          />
        </label>

        <label>
          댓글 내용
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            placeholder="댓글을 입력하세요"
            rows="4"
          />
        </label>

        <button className="primary-action-button" type="submit">댓글 등록</button>
      </form>
    </section>
  );
}
