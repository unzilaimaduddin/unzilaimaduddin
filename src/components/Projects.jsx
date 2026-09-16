function Projects() {
  const projectList = [
    {
      icon: "⛅",
      name: "Weather App",
      description:
        "Real-time weather app using Open-Mateo API with geocoding search.",
      link: "#",
    },
    {
      icon: "✅",
      name: "To-Do List",
      description:
        "Task manager to add, complete, and delete daily to-do items.",
      link: "#",
    },
    {
      icon: "❌",
      name: "Tic-Tac-Toe",
      description:
        "Classic two-player Tic-Tac-Toe game with win detection.",
      link: "https://tic-tac-toe-by-unzila.vercel.app/",
    },
    {
      icon: "✊",
      name: "Rock-Paper-Scissors",
      description:
        "Interactive Rock-Paper-Scissors game against the computer.",
      link: "#",
    },
    {
      icon: "📝",
      name: "Notes App",
      description:
        "Note-taking app with localStorage so notes persist after refresh.",
      link: "#",
    },
    {
      icon: "💱",
      name: "Currency Converter",
      description:
        "Live currency converter using ExchangeRate API with async/await.",
      link: "#",
    },
    {
      icon: "🔢",
      name: "Calculator",
      description:
        "Fully functional calculator with button-click sound effects.",
      link: "#",
    },
  ];

  return (
    <div className="projects-section" id="projects">
      <h2>Projects</h2>

      <div className="project-grid">
        {projectList.map((project, index) => (
          <div className="project-card" key={index}>
            <span className="project-icon">{project.icon}</span>

            <h3>{project.name}</h3>

            <p>{project.description}</p>

            <a href={project.link}>View Project</a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;