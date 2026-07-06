import "../components/css/Write.css";
import "../components/css/Edit.css";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

function createInitialForm(post) {
  return {
    category: post.category,
    title: post.title,
    writer: post.writer,
    hashtags: post.hashtags.join(" "),
    attachmentName: post.attachmentName,
    fontSize: post.editorOptions.fontSize,
    color: post.editorOptions.color,
    content: post.content,
  };
}

export default function Edit({ posts, categories, onUpdate }) {
  const { no } = useParams();
  const navigate = useNavigate();

  const postNo = Number(no);
  const post = posts.find((item) => item.no === postNo);

  if (!post) {
    return (
      <section className="page-box edit-page">
        <h1>수정할 게시글을 찾을 수 없습니다.</h1>
        <Link className="text-link-button" to="/">
          목록으로 돌아가기
        </Link>
      </section>
    );
  }

  return (
    <EditForm
      post={post}
      categories={categories}
      onUpdate={onUpdate}
      onCancel={() => navigate(`/view/${post.no}`)}
      onFinish={() => navigate(`/view/${post.no}`)}
    />
  );
}

function EditForm({ post, categories, onUpdate, onCancel, onFinish }) {
  const [form, setForm] = useState(() => createInitialForm(post));
  const [errorMessage, setErrorMessage] = useState("");

  const selectableCategories = categories.filter(
    (category) => category !== "전체게시판"
  );

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    setForm((currentForm) => ({
      ...currentForm,
      attachmentName: file ? file.name : currentForm.attachmentName,
    }));
  }

  function handleRemoveFile() {
    setForm((currentForm) => ({
      ...currentForm,
      attachmentName: "",
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim() || !form.writer.trim() || !form.content.trim()) {
      setErrorMessage("제목, 작성자, 게시글 내용을 모두 입력하세요.");
      return;
    }

    onUpdate(post.no, form);
    onFinish();
  }

  return (
    <section className="page-box edit-page editor-page">
      <header className="page-header-box editor-hero">
        <p className="editor-eyebrow">Edit</p>
        <h1>게시글 수정</h1>
        <p>기존 게시글의 핵심 정보와 본문을 한 화면에서 정리합니다.</p>
      </header>

      <form className="form-box editor-form" onSubmit={handleSubmit}>
        {errorMessage && <p className="error-message">{errorMessage}</p>}

        <section className="form-section-card">
          <div className="form-section-header">
            <h2>기본 정보</h2>
            <p className="helper-text">목록과 상세 화면에 바로 반영되는 값입니다.</p>
          </div>

          <div className="form-grid">
            <label>
              게시판 종류
              <select name="category" value={form.category} onChange={handleChange}>
                {selectableCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label>
              작성자
              <input name="writer" value={form.writer} onChange={handleChange} />
            </label>

            <label className="field-span-2">
              제목
              <input name="title" value={form.title} onChange={handleChange} />
            </label>
          </div>
        </section>

        <section className="form-section-card">
          <div className="form-section-header">
            <h2>부가 정보</h2>
            <p className="helper-text">첨부파일과 해시태그를 정리합니다.</p>
          </div>

          <div className="form-grid">
            <label>
              첨부파일 변경
              <input type="file" onChange={handleFileChange} />
            </label>

            <label>
              해시태그
              <input name="hashtags" value={form.hashtags} onChange={handleChange} />
            </label>
          </div>

          <div className="file-status-row">
            <p className="form-note">현재 첨부파일: {form.attachmentName || "없음"}</p>
            <button className="danger-text-button" type="button" onClick={handleRemoveFile}>
              첨부파일 제거
            </button>
          </div>
        </section>

        <section className="form-section-card editor-toolkit-card">
          <div className="form-section-header">
            <h2>작성 툴킷</h2>
            <p className="helper-text">현재는 화면에 표시되는 더미 옵션입니다.</p>
          </div>

          <div className="form-grid compact-form-grid">
            <label>
              글씨 크기
              <select name="fontSize" value={form.fontSize} onChange={handleChange}>
                <option value="작게">작게</option>
                <option value="기본">기본</option>
                <option value="크게">크게</option>
              </select>
            </label>

            <label>
              색상
              <select name="color" value={form.color} onChange={handleChange}>
                <option value="기본색">기본색</option>
                <option value="빨강">빨강</option>
                <option value="파랑">파랑</option>
                <option value="초록">초록</option>
              </select>
            </label>
          </div>
        </section>

        <section className="form-section-card content-editor-card">
          <label>
            게시글 내용
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              rows="12"
            />
          </label>
        </section>

        <div className="action-box editor-action-box">
          <button className="primary-action-button" type="submit">
            수정
          </button>
          <button className="text-action-button" type="button" onClick={onCancel}>
            취소
          </button>
        </div>
      </form>
    </section>
  );
}
