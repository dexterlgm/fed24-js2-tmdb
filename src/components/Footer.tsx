import { Container } from "react-bootstrap";
import { Link } from "react-router";

const Footer = () => {
	return (
		<Container
			fluid
			className="w-auto p-0 m-0 mx-2 py-1 mt-3 d-flex justify-content-center align-items-center"
			id="footer"
		>
			<p className="m-0 p-2 text-center">
				TMDb© <br />{" "}
				<Link to={"mailto:fakeemail@tmdb.com"}>Contact</Link>
			</p>
		</Container>
	);
};

export default Footer;
