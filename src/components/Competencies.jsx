import styles from "./Competencies.module.css";

const competencies = [
  {
    title: "Technical Support",
    description:
      "Hardware and software troubleshooting, Windows support and network connectivity.",
    skills: [
      "Troubleshooting",
      "Windows",
      "End-User Support",
    ],
  },
  {
    title: "Systems Administration",
    description:
      "Device configuration, application updates, account management and access restrictions.",
    skills: [
      "Device Management",
      "User Accounts",
      "Access Control",
    ],
  },
  {
    title: "User Training & Support",
    description:
      "Technical instruction, user assistance and coordination with external IT teams.",
    skills: [
      "Technical Training",
      "Communication",
      "Problem Solving",
    ],
  },
  {
    title: "Application Development",
    description:
      "Web development knowledge supported by formal education and hands-on technical projects.",
    skills: [
      "React",
      "JavaScript",
      "REST APIs",
      "SQL",
    ],
  },
];

function Competencies() {
  return (
    <section
      className={styles.section}
      aria-labelledby="competencies-heading"
    >
      <div className={styles.container}>
        <h2 id="competencies-heading">
          Core Competencies
        </h2>

        <div className={styles.grid}>
          {competencies.map((item) => (
            <article
              className={styles.card}
              key={item.title}
            >
              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <ul className={styles.skills}>
                {item.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Competencies;