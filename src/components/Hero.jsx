import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Hero.modules.css";

function Hero() {
  const roles = [
    "Frontend Developer",
    "React Developer",
    "UI Builder"
  ];

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      setText(roles[index].slice(0, current + 1));
      current++;

      if (current === roles[index].length) {
        setTimeout(() => {
          current = 0;
          setIndex((prev) => (prev + 1) % roles.length);
        }, 1000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [index]);

  return (
    <section className="hero">
      <div className="hero-content">

        <h1>
          Hi, I’m <span>Anthony Anglin</span>
        </h1>

        <h2 className="typing-text">
          {text}
          <span className="cursor">|</span>
        </h2>

        <p>
          I build modern, responsive web applications using React and
          focus on clean UI and great user experience.
        </p>

        <div className="hero-buttons">
          <Link to="/projects">
            <button className="btn primary">View Projects</button>
          </Link>

          <Link to="/contact">
            <button className="btn secondary">Contact Me</button>
          </Link>
        </div>

        <section className="skills">
  <h2>Skills</h2>

  <div className="skills-grid">
    <span>React</span>
    <span>JavaScript</span>
    <span>CSS</span>
    <span>Git</span>
    <span>Responsive Design</span>
  </div>
</section>

      </div>
    </section>
  );
}

export default Hero;