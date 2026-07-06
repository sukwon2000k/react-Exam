# 자유게시판 React 더미데이터 버전

React와 React Router만 사용한 기본 자유게시판입니다.
DB와 localStorage는 사용하지 않고, `src/data/dummyData.js`의 더미데이터를 초기값으로 사용합니다.

이번 버전에서는 `src/components.css`를 추가해 border 중심으로만 영역을 구분했습니다.
색상, 카드 디자인, hover 효과 같은 세부 꾸미기는 넣지 않았고, Header, Sidebar, 본문, 오른쪽 뉴스/인기글 영역이 보이도록 기본 박스만 잡았습니다.

## 실행 방법

```bash
npm install
npm run dev
```

## 라우터 구조

```txt
/              전체 게시글 목록
/write         게시글 작성
/view/:no      게시글 상세보기
/edit/:no      게시글 수정
/myinfo        내정보
*              404 페이지
```

## 주요 파일

```txt
src/main.jsx
src/App.jsx
src/components.css
src/data/dummyData.js
src/components/
src/pages/
```

## 주의

DB와 localStorage를 쓰지 않기 때문에 새로고침하면 작성/수정/삭제한 데이터가 초기 더미데이터로 돌아갑니다.
`components.css`는 꾸미기용 CSS가 아니라 영역 확인용 border CSS입니다.
