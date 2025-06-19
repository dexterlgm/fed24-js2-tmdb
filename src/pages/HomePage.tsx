import { Container } from "react-bootstrap";
import useDocumentTitle from "../hooks/useDocumentTitle";

const HomePage = () => {
	useDocumentTitle(`TMDb - Home`);

	return (
		<Container
			fluid
			className="d-flex flex-grow-1 align-items-center justify-content-center flex-column"
		>
			<h1>Welcome to TMDb</h1>
			<h4>The Movie Database</h4>
		</Container>
	);
};

export default HomePage;
