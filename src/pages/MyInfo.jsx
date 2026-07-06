import "../components/css/MyInfo.css";

export default function MyInfo({ user }) {
  return (
    <section className="page-box myinfo-page">
      <header className="page-header-box myinfo-hero">
        <div>
          <p className="eyebrow-text">Profile</p>
          <h1>내정보</h1>
          <p>더미데이터로 표시되는 기본 사용자 정보입니다.</p>
        </div>
        <div className="profile-badge" aria-hidden="true">
          {user.nickname.slice(0, 1)}
        </div>
      </header>

      <section className="section-box profile-summary-card">
        <div>
          <p className="eyebrow-text">Nickname</p>
          <h2>{user.nickname}</h2>
          <p>{user.profile}</p>
        </div>
        <p className="profile-email">{user.email}</p>
      </section>

      <dl className="info-box">
        <div>
          <dt>아이디</dt>
          <dd>{user.id}</dd>
        </div>

        <div>
          <dt>비밀번호</dt>
          <dd>{user.password}</dd>
        </div>

        <div>
          <dt>닉네임</dt>
          <dd>{user.nickname}</dd>
        </div>

        <div>
          <dt>프로필</dt>
          <dd>{user.profile}</dd>
        </div>

        <div>
          <dt>생성연도</dt>
          <dd>{user.createdYear}</dd>
        </div>

        <div>
          <dt>이메일</dt>
          <dd>{user.email}</dd>
        </div>

        <div>
          <dt>선호 게시판</dt>
          <dd>{user.favoriteBoard}</dd>
        </div>
      </dl>
    </section>
  );
}
