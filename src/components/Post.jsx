import React from "react";
import styles from "../styles/Post.module.css";
import userIcon from "../assets/user.svg";

const Post = ({ post, onDelete }) => {
  return (
    <div className={styles.postCard}>
      <div className={styles.leftSide}>
        <div className={styles.userLogoWrapper}>
          <img src={userIcon} alt="User" className={styles.userAvatar} />
          <span className={styles.userLabel}>User logo</span>
        </div>
        <div className={styles.content}>
          <h3 className={styles.postTitle}>{post.title}</h3>
          <p className={styles.postText}>{post.text}</p>
        </div>
      </div>

      <div className={styles.rightSide}>
        <span className={styles.postId}>id поста: {post.id}</span>
        <button className={styles.deleteBtn} onClick={() => onDelete(post.id)}>
          Удалить
        </button>
      </div>
    </div>
  );
};

export default Post;
