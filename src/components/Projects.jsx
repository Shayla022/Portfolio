import "../styles/Projects.css";
import games from "../assets/games.png";
import youtube from "../assets/youtube.png";
import disney from "../assets/disney.png";
import instagram from "../assets/instagram.png";
import weather from "../assets/weather.png";
import todo from "../assets/todo.png";
import calculator from "../assets/calculator.png";
import word from "../assets/word.png";
import atm from "../assets/atm.png";

function Projects() {
  const projects = [
    {
      title: "YouTube Clone",
      image: youtube,
      description: "React YouTube clone using YouTube API.",
      github: "https://github.com/Shayla022/FrontEnd",
      // live: "front-end-seven-phi-59.vercel.app",
    },

    {
      title: "Disney Princess Login",
      image: disney,
      description: "Login and search your favorite princess.",
      github: "https://github.com/Shayla022/DOM",
      live: "",
    },

    {
      title: "Instagram Clone page",
      image: instagram,
      description: "Instagram login UI clone.",
      github: "https://github.com/Shayla022/HTML",
      live: "",
    },

    {
      title: "Weather App",
      image: weather,
      description: "Weather app using OpenWeather API.",
      github: "https://github.com/Shayla022/FrontEnd",
      live: "",
    },

    {
      title: "Todo App",
      image: todo,
      description: "Todo application with local storage.",
      github: "https://github.com/Shayla022/Todo",
      live: "",
    },

    {
      title: "Calculator",
      image: calculator,
      description: "Responsive Calculator.",
      github: "https://github.com/Shayla022/HTML",
      live: "",
    },

    {
      title: "Word Game",
      image: word,
      description: "Typing game with score system.",
      github: "https://github.com/Shayla022/Game--project",
      live: "",
    },

    {
      title: "Rock Paper Scissors",
      image: games,
      description: "Fun game with computer interaction.",
      github: "https://github.com/Shayla022/Game--project",
      live: "",
    },

    {
      title: "ATM Transaction",
      image: atm,
      description: "Locate your ATM Transactions and history.",
      github: "https://github.com/Shayla022/ATM",
      // live: "https://atm-liard-nu.vercel.app/",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.image} alt="" />
            <h3>{project.title}</h3>
            <p>{project.description}</p>


            {/* <div className="buttons">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

              <a href={project.live} target="_blank" rel="noopener noreferrer">
                Live Demo
              </a>
            </div> */}
            
            <div className="buttons">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </a>
              )}
            </div>
            
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
