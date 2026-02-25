import React from "react";
import styles from "../styles/Header.module.css";
import logoImg from "../assets/logo.svg";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logoContainer}>
        <img src={logoImg} alt="MECK Logo" className={styles.logoIcon} />
        <span className={styles.logoText}>MECK</span>
      </div>
      <nav className={styles.nav}>
        <span>Главная</span>
        <span>Музыка</span>
        <span>Сообщества</span>
        <span>Друзья</span>
      </nav>
    </header>
  );
};

export default Header;
