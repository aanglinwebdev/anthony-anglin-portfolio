import { Link } from "react-router-dom";
import styles from "./AboutPage.module.css";

function AboutPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>

        <header className={styles.intro}>
          <h1>About Me</h1>

          <p>
            I am a technology-focused professional with
            a background in IT education, system
            administration, technical support, web
            development and business operations.
          </p>

          <p>
            My experience combines technical
            problem-solving with user communication,
            training, accuracy and operational
            discipline. I enjoy helping people understand
            technology and resolve practical challenges.
          </p>
        </header>

        <div className={styles.layout}>

          <section className={styles.experience}>
            <h2>Professional Experience</h2>

            <article className={styles.experienceCard}>
              <h3>
                IT &amp; Mathematics Teacher /
                Tablets in Schools System Administrator
              </h3>

              <p className={styles.organization}>
                Belmont Academy — Jamaica
              </p>

              <p>
                Over five years of teaching experience
                supported by hands-on responsibility
                for educational technology and
                end-user support.
              </p>

              <ul>
                <li>
                  Configured tablets and managed
                  application installations and updates.
                </li>
                <li>
                  Troubleshot hardware, software and
                  wireless connectivity issues.
                </li>
                <li>
                  Managed user accounts, device
                  security and access restrictions.
                </li>
                <li>
                  Provided technical training and
                  assistance to teachers and students.
                </li>
                <li>
                  Tracked device inventory and
                  escalated technical issues to
                  external IT providers.
                </li>
              </ul>
            </article>

            <article className={styles.experienceCard}>
              <h3>Logistics &amp; Warehouse Operations</h3>

              <p className={styles.organization}>
                Canada — 2015 to Present
              </p>

              <p>
                Developed transferable professional
                skills in fast-paced operational
                environments where accuracy,
                accountability and teamwork are essential.
              </p>

              <ul>
                <li>
                  Inventory management and order
                  processing.
                </li>
                <li>
                  Quality control and adherence to
                  operational procedures.
                </li>
                <li>
                  Problem-solving, time management
                  and attention to detail.
                </li>
                <li>
                  Experience using digital warehouse
                  systems and scanning technology.
                </li>
              </ul>
            </article>

            <article className={styles.experienceCard}>
              <h3>
                Implementation Support Specialist
                (Trainee)
              </h3>

              <p className={styles.organization}>
                Salary.com — Jamaica
              </p>

              <p>
                Completed a period of professional
                training and job shadowing, gaining
                exposure to enterprise software
                implementation and technical support
                processes.
              </p>
            </article>
          </section>

          <aside className={styles.sidebar}>

            <section className={styles.sideCard}>
              <h2>Education</h2>

              <div className={styles.educationItem}>
                <h3>
                  Bachelor's Degree in Computer
                  Information Science
                </h3>

                <p>Northern Caribbean University</p>
                <span>2009</span>
              </div>

              <div className={styles.educationItem}>
                <h3>
                  Full-Stack Web Development
                  Certificate
                </h3>

                <p>York University</p>
                <span>2023</span>
              </div>
            </section>

            <section className={styles.sideCard}>
              <h2>Professional Focus</h2>

              <ul className={styles.focusList}>
                <li>Technical Support</li>
                <li>Application Support</li>
                <li>Systems Administration</li>
                <li>Technical Training</li>
                <li>Business Operations</li>
              </ul>
            </section>

            <section className={styles.sideCard}>
              <h2>Professional Goals</h2>

              <p>
                I am interested in long-term
                opportunities where I can contribute
                my technical and operational skills,
                support users and continue developing
                professionally.
              </p>

              <Link
                to="/contact"
                className={styles.contactButton}
              >
                Get in Touch →
              </Link>
            </section>

          </aside>
        </div>

      </div>
    </main>
  );
}

export default AboutPage;