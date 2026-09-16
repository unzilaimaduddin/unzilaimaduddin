import { useState, useEffect } from "react";

function DarkModeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button onClick={() => setDark(!dark)} className="dark-toggle">
      {dark ? "☀️" : "🌙"}
    </button>
  );
}

export default DarkModeToggle;