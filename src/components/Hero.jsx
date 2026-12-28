import { Link } from "react-router-dom";
import styles from "./Hero.module.css";

const credentials = [
  {
    title: "5+ Years",
    description: "IT & Mathematics teaching",
  },
  {
    title: "BSc",
    description: "Computer Information Science",
  },
  {
    title: "York University",
    description: "Full-Stack Web Development",
  },
];

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.heroGrid}>
          <div className={styles.content}>
            <p className={styles.location}>
              Mississauga, Ontario, Canada
            </p>

            <h1 className={styles.name}>
              Anthony Anglin
            </h1>

            <h2 className={styles.headline}>
              Technical Support &amp; IT Systems
            </h2>

            <p className={styles.description}>
              IT professional with a background in
              system administration, technical
              troubleshooting, user training and web
              development. I combine technical knowledge
              with hands-on operations experience to help
              people and organizations use technology
              effectively.
            </p>

            <div className={styles.actions}>
              <Link
                to="/projects"
                className={styles.primaryButton}
              >
                View Projects →
              </Link>

              <Link
                to="/contact"
                className={styles.secondaryButton}
              >
                Contact Me
              </Link>
            </div>
          </div>

          <div className={styles.portrait}>
            <img
              src="/images/anthony-anglin.png"
              alt="Professional portrait of Anthony Anglin"
              width="400"
              height="500"
            />
          </div>
        </div>

        <ul className={styles.credentials}>
          {credentials.map((credential) => (
            <li
              key={credential.title}
              className={styles.credential}
            >
              <strong>{credential.title}</strong>
              <span>{credential.description}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Hero;