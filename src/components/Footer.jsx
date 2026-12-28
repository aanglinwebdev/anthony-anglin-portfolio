import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        <div className={styles.identity}>
          <strong>Anthony Anglin</strong>
          <span>Technical Support &amp; IT Systems</span>
        </div>

        <nav
          className={styles.links}
          aria-label="Footer navigation"
        >
          <Link to="/contact">Contact</Link>

          <a
            href="https://www.linkedin.com/in/anthonyanglin/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://github.com/aanglinwebdev"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        </nav>

        <p className={styles.copyright}>
          © {new Date().getFullYear()} Anthony Anglin
        </p>

      </div>
    </footer>
  );
}

export default Footer;