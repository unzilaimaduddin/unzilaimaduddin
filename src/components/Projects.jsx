function Projects() {
  const projectList = [

    {
      icon: "💜",
      name: "Purple Store (React)",
      description:
        "Modern e-commerce website built with React, React Router and CSS. Features include product search, category filtering, product details, shopping cart, quantity management and checkout.",
      link: "https://purple-store-unzila.vercel.app/",
    },

    {
      icon: "🛍️",
      name: "MyShop (React)",
      description:
        "Online shopping app built with React, React Router and Context API. Browse products, search, filter by category and manage cart.",
      link: "https://myshop-unzila.vercel.app/",
    },
    {
      icon: "📝",
      name: "To-Do App (React)",
      description:
        "To-do app built with React using useState, useEffect and localStorage.",
      link: "https://unzila-todo-app-react.netlify.app/",
    },
    {
      icon: "⚛️",
      name: "Weather App (React)",
      description:
        "Weather app built with React using useState, async/await and Open-Meteo API.",
      link: "https://unzila-weather-app-react.netlify.app/",
    },

    {
      icon: "⛅",
      name: "Weather App",
      description:
        "Real-time weather app using Open-Meteo API with geocoding search.",
      link: "https://unzila-weather-app.netlify.app",
    },
    {
      icon: "✅",
      name: "To-Do List",
      description:
        "Task manager to add, complete, and delete daily to-do items.",
      link: "https://unzila-todo-list.netlify.app/",
    },
    {
      icon: "❌",
      name: "Tic-Tac-Toe",
      description:
        "Classic two-player Tic-Tac-Toe game with win detection.",
      link: "https://unzila-tic-tac-toe.netlify.app/",
    },
    {
      icon: "✊",
      name: "Rock-Paper-Scissors",
      description:
        "Interactive Rock-Paper-Scissors game against the computer.",
      link: "https://unzila-rock-paper-scissors.netlify.app/",
    },
    {
      icon: "📝",
      name: "Notes App",
      description:
        "Note-taking app with localStorage so notes persist after refresh.",
      link: "https://unzila-notes-app.netlify.app/",
    },
    {
      icon: "💱",
      name: "Currency Converter",
      description:
        "Live currency converter using ExchangeRate API with async/await.",
      link: "https://unzila-currency-converter.netlify.app/",
    },
    {
      icon: "🔢",
      name: "Calculator",
      description:
        "Fully functional calculator with button-click sound effects.",
      link: "https://unzila-calculator.netlify.app/",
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

            <a href={project.link} target="_blank" rel="noopener noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;