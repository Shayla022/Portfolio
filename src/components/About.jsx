import "../styles/About.css";
import profile from "../assets/profile.png";

function About() {
  return (
    <section className="about" id="about">
      {/* <h2>About Me</h2> */}

      <div className="about-container">
        <div className="about-image">
          {/* <img src={profile} alt="Shayla" /> */}
        </div>

        <div className="about-content">
          <h3>Hello 👋 I'm Shayla</h3>

          <p>
            I am a passionate Frontend Web Developer who has completed Bachelor
            of Computer Applications (BCA).
          </p>

          <p>
            I enjoy building responsive websites, JavaScript games, React
            applications and API-based projects.
          </p>

          <p>
            I am currently looking for an opportunity as a Frontend Developer
            where I can improve my skills and contribute to real-world projects.
          </p>

          <div className="about-buttons">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="resume-btn"
            >
              View Resume
            </a>
          </div>

          <div className="about-info">
            {/* <div>
              <span>Name</span>
              <h4>Shayla</h4>
            </div> */}

            {/* <div>
              <span>Email</span>
              <h4>Chauhan28sk@gmail.com</h4>
            </div> */}

            {/* <div>
              <span>Education</span>
              <h4>BCA Graduate</h4>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
