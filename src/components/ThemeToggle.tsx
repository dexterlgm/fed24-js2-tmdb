import { useContext } from "react";
import { Button } from "react-bootstrap";
import { ThemeContext } from "../context/ThemeContext";

const ThemeToggle = () => {
	const context = useContext(ThemeContext);

	if (!context) {
		throw new Error("ThemeToggle not used in ThemeContextProvider");
	}

	const { theme, toggleTheme } = context;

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
