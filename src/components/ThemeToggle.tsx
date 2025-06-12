import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";

const ThemeToggle = () => {
	const [theme, setTheme] = useState(() => {
		return localStorage.getItem("theme") || "light";
	});

	useEffect(() => {
		document.body.setAttribute("data-bs-theme", theme);
		localStorage.setItem("theme", theme);
	}, [theme]);

	const toggleTheme = () => {
		setTheme(theme === "light" ? "dark" : "light");
	};

	return (
		<Button
			onClick={toggleTheme}
			variant="outline-secondary"
			aria-label={
				theme === "light" ? "Toggle darkmode" : "Toggle lightmode"
			}
		>
			{theme === "light" ? "🌙" : "☀️"}
		</Button>
	);
};

export default ThemeToggle;
