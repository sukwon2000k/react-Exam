import { useMemo, useState } from "react";
import { Navigate, Route, Routes } from "react-router";

import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import View from "./pages/View.jsx";
import Write from "./pages/Write.jsx";
import Edit from "./pages/Edit.jsx";
import MyInfo from "./pages/MyInfo.jsx";
import NotFound from "./pages/NotFound.jsx";
import { categories, dummyNews, dummyPosts, dummyUser } from "./data/dummyData.js";

function getNextPostNo(posts) {
  if (posts.length === 0) {
    return 1;
  }

  return Math.max(...posts.map((post) => post.no)) + 1;
}

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

function parseHashtags(value) {
  return value
    .split(/[#,\s]+/)
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export default function App() {
  const [posts, setPosts] = useState(dummyPosts);
  const [selectedCategory, setSelectedCategory] = useState("전체게시판");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [recentSearches, setRecentSearches] = useState([]);
  const [theme, setTheme] = useState("light");

  const popularKeywords = useMemo(
    () => ["React", "Router", "검색", "더미데이터", "좋아요"],
    []
  );

  const popularPosts = useMemo(() => {
    return [...posts]
      .sort((a, b) => b.views + b.likes * 5 - (a.views + a.likes * 5))
      .slice(0, 5);
  }, [posts]);

  function resetBoardView() {
    setSelectedCategory("전체게시판");
    setSearchKeyword("");
  }

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === "light" ? "black" : "light"));
  }

  function submitSearch(keyword) {
    const nextKeyword = keyword.trim();

    setSearchKeyword(nextKeyword);

    if (!nextKeyword) {
      return;
    }

    setRecentSearches((currentSearches) => {
      const withoutDuplicate = currentSearches.filter(
        (item) => item.toLowerCase() !== nextKeyword.toLowerCase()
      );

      return [nextKeyword, ...withoutDuplicate].slice(0, 5);
    });
  }

  function clearSearch() {
    setSearchKeyword("");
  }

  function createPost(formValues) {
    const nextNo = getNextPostNo(posts);
    const today = getToday();

    const newPost = {
      no: nextNo,
      category: formValues.category,
      title: formValues.title.trim(),
      writer: formValues.writer.trim(),
      content: formValues.content.trim(),
      hashtags: parseHashtags(formValues.hashtags),
      attachmentName: formValues.attachmentName,
      editorOptions: {
        fontSize: formValues.fontSize,
        color: formValues.color,
      },
      createdAt: today,
      updatedAt: null,
      views: 0,
      likes: 0,
      comments: [],
    };

    setPosts((currentPosts) => [newPost, ...currentPosts]);

    return nextNo;
  }

  function updatePost(no, formValues) {
    setPosts((currentPosts) =>
      currentPosts.map((post) => {
        if (post.no !== no) {
          return post;
        }

        return {
          ...post,
          category: formValues.category,
          title: formValues.title.trim(),
          writer: formValues.writer.trim(),
          content: formValues.content.trim(),
          hashtags: parseHashtags(formValues.hashtags),
          attachmentName: formValues.attachmentName,
          editorOptions: {
            fontSize: formValues.fontSize,
            color: formValues.color,
          },
          updatedAt: getToday(),
        };
      })
    );
  }

  function deletePost(no) {
    setPosts((currentPosts) => currentPosts.filter((post) => post.no !== no));
  }

  function increaseView(no) {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.no === no ? { ...post, views: post.views + 1 } : post
      )
    );
  }

  function likePost(no) {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.no === no ? { ...post, likes: post.likes + 1 } : post
      )
    );
  }

  function addComment(no, commentValues) {
    const newComment = {
      id: Date.now(),
      writer: commentValues.writer.trim(),
      content: commentValues.content.trim(),
      createdAt: getToday(),
    };

    setPosts((currentPosts) =>
      currentPosts.map((post) => {
        if (post.no !== no) {
          return post;
        }

        return {
          ...post,
          comments: [...post.comments, newComment],
        };
      })
    );
  }

  return (
    <Routes>
      <Route
        element={
          <Layout
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchKeyword={searchKeyword}
            onSubmitSearch={submitSearch}
            onClearSearch={clearSearch}
            recentSearches={recentSearches}
            popularKeywords={popularKeywords}
            popularPosts={popularPosts}
            newsArticles={dummyNews}
            theme={theme}
            onToggleTheme={toggleTheme}
            onResetBoardView={resetBoardView}
          />
        }
      >
        <Route
          index
          element={
            <Home
              posts={posts}
              selectedCategory={selectedCategory}
              searchKeyword={searchKeyword}
              onSelectCategory={setSelectedCategory}
            />
          }
        />

        <Route
          path="write"
          element={<Write categories={categories} onCreate={createPost} />}
        />

        <Route
          path="view/:no"
          element={
            <View
              posts={posts}
              onIncreaseView={increaseView}
              onLike={likePost}
              onDelete={deletePost}
              onAddComment={addComment}
            />
          }
        />

        <Route
          path="edit/:no"
          element={
            <Edit
              posts={posts}
              categories={categories}
              onUpdate={updatePost}
            />
          }
        />

        <Route path="edit" element={<Navigate to="/" replace />} />
        <Route path="myinfo" element={<MyInfo user={dummyUser} />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
