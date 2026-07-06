import "../components/css/Write.css";
import { useState } from "react";
import { useNavigate } from "react-router";

function createInitialForm(categories) {
  return {
    category: categories.includes("일상") ? "일상" : categories[0],
    title: "",
    writer: "",
    hashtags: "",
    attachmentName: "",
    fontSize: "기본",
    color: "기본색",
    content: "",
  };
}

export default function Write({ categories, onCreate }) {
  const navigate = useNavigate();
  const [form, setForm] = useState(() => createInitialForm(categories));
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
      attachmentName: file ? file.name : "",
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim() || !form.writer.trim() || !form.content.trim()) {
      setErrorMessage("제목, 작성자, 게시글 내용을 모두 입력하세요.");
      return;
    }

    const newPostNo = onCreate(form);
    navigate(`/view/${newPostNo}`);
  }

  return (
    <section className="page-box write-page editor-page">
      <header className="page-header-box editor-hero">
        <p className="editor-eyebrow">Write</p>
        <h1>게시글 작성</h1>
        <p>
          제목, 분류, 본문을 먼저 채우고 해시태그와 첨부파일은 필요한 만큼만 추가하세요.
        </p>
      </header>

      <form className="form-box editor-form" onSubmit={handleSubmit}>
        {errorMessage && <p className="error-message">{errorMessage}</p>}

        <section className="form-section-card">
          <div className="form-section-header">
            <h2>기본 정보</h2>
            <p className="helper-text">게시판 목록에서 가장 먼저 보이는 정보입니다.</p>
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
              <input
                name="writer"
                value={form.writer}
                onChange={handleChange}
                placeholder="작성자 이름"
              />
            </label>

            <label className="field-span-2">
              제목
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="제목을 입력하세요"
              />
            </label>
          </div>
        </section>

        <section className="form-section-card">
          <div className="form-section-header">
            <h2>부가 정보</h2>
            <p className="helper-text">검색과 분류에 도움이 되는 선택 정보입니다.</p>
          </div>

          <div className="form-grid">
            <label>
              첨부파일
              <input type="file" onChange={handleFileChange} />
            </label>

            <label>
              해시태그
              <input
                name="hashtags"
                value={form.hashtags}
                onChange={handleChange}
                placeholder="예: React Router 자유게시판"
              />
            </label>
          </div>

          <p className="form-note">선택된 첨부파일: {form.attachmentName || "없음"}</p>
        </section>

        <section className="form-section-card editor-toolkit-card">
          <div className="form-section-header">
            <h2>작성 툴킷</h2>
            <p className="helper-text">지금은 더미 옵션이며, 나중에 에디터 기능으로 확장할 수 있습니다.</p>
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
              placeholder="게시글 내용을 입력하세요"
              rows="12"
            />
          </label>
        </section>

        <div className="action-box editor-action-box">
          <button className="primary-action-button" type="submit">
            작성
          </button>
          <button className="text-action-button" type="button" onClick={() => navigate(-1)}>
            취소
          </button>
        </div>
      </form>
    </section>
  );
}
