import React, { useState } from "react";
import styles from "../styles/PostForm.module.css";

const PostForm = ({ onAddPost }) => {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (title && text) {
      onAddPost({ title, text });
      setTitle("");
      setText("");
    }
  };

  return (
    <div className={styles.formContainer}>
      <h3>Написать пост</h3>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Заголовок"
      />
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Введите текст..."
      />
      <button onClick={handleSubmit}>Публикация</button>
    </div>
  );
};

export default PostForm;
