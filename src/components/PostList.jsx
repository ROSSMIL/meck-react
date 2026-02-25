import React from "react";
import Post from "./Post";
import styles from "../styles/PostList.module.css";

const PostList = ({ posts, onDelete }) => {
  return (
    <div className={styles.listContainer}>
      <h2 className={styles.title}>Список постов</h2>
      {posts.map((post) => (
        <Post key={post.id} post={post} onDelete={onDelete} />
      ))}
      <button className={styles.nextButton}>Далее</button>
    </div>
  );
};

export default PostList;
