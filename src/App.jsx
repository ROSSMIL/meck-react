import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./components/Header";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";
import styles from "./styles/App.module.css";

const API_URL = "https://699eddf778dda56d396ba74b.mockapi.io/posts";

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get(API_URL).then((res) => setPosts(res.data));
  }, []);

  const handleAddPost = async (newPost) => {
    const res = await axios.post(API_URL, newPost);
    setPosts([...posts, res.data]);
  };

  const handleDeletePost = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    setPosts(posts.filter((p) => p.id !== id));
  };

  return (
    <div className={styles.appWrapper}>
      <Header />
      <div className={styles.mainContent}>
        <PostList posts={posts} onDelete={handleDeletePost} />
        <PostForm onAddPost={handleAddPost} />
      </div>
    </div>
  );
}

export default App;
