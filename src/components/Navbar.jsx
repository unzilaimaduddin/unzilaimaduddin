import DarkModeToggle from "./DarkModeToggle";

function Navbar() {
    const scrollToSection = (e, id) => {
        e.preventDefault();
        document.getElementById(id).scrollIntoView({ behavior: "smooth" });
    };

    return (
        <nav>
            <h2 className="logo" onClick={(e) => scrollToSection(e, "home")} style={{ cursor: "pointer" }}>
                UI.
            </h2>
            <ul className="nav-links">
                <li><a href="#home" onClick={(e) => scrollToSection(e, "home")}>HOME</a></li>
                <li><a href="#about" onClick={(e) => scrollToSection(e, "about")}>ABOUT</a></li>
                <li><a href="#skills" onClick={(e) => scrollToSection(e, "skills")}>SKILLS</a></li>
                <li><a href="#projects" onClick={(e) => scrollToSection(e, "projects")}>PROJECTS</a></li>
                <li><a href="#contact" onClick={(e) => scrollToSection(e, "contact")}>CONTACT</a></li>
            </ul>
            <DarkModeToggle />
        </nav>
    )
}

export default Navbar;