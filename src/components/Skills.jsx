function Skills() {
    const skillsList = [
        { icon: "🌐", name: "HTML", desc: "Structuring clean, semantic web pages" },
        { icon: "🎨", name: "CSS", desc: "Styling responsive, modern layouts" },
        { icon: "⚡", name: "JavaScript", desc: "Building interactive logic and DOM features" },
        { icon: "⚛️", name: "React", desc: "Creating reusable component-based UIs" },
        { icon: "🔧", name: "Git & GitHub", desc: "Version control and collaboration" },
        { icon: "🔗", name: "REST APIs", desc: "Fetching and handling live data (async/await)" },
        { icon: "📱", name: "Responsive Web Design", desc: "Layouts that adapt to any screen size" },
        { icon: "⚡", name: "Vite", desc: "Fast dev environment and builds" }
    ];

    return (
        <div className="skills-section" id="skills">
            <h2>Skills</h2>

            <div className="skills-grid">
                {skillsList.map((skill, index) => (
                    <div className="skill-badge" key={index}>
                        <span className="skill-icon">{skill.icon}</span>
                        <h4 className="skill-name">{skill.name}</h4>
                        <p className="skill-desc">{skill.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Skills;

