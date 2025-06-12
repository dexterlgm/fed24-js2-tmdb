import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { NavLink } from "react-router";
import ThemeToggle from "./ThemeToggle";

function Navigation() {
	return (
		<Navbar expand="sm" className="bg-body-tertiary">
			<Container fluid className="px-3">
				<Container fluid className="w-50 m-0 align-middle">
					<Navbar.Brand href="/" className="align-middle">
						TMDB
					</Navbar.Brand>
					<ThemeToggle />
				</Container>
				<Navbar.Toggle aria-controls="basic-navbar-nav" />
				<Navbar.Collapse id="basic-navbar-nav">
					<Nav className="ms-auto nav-underline justify-content-end d-flex">
						<NavDropdown title="Movies" id="movies-nav-dropdown">
							<NavDropdown.Item href="/popular">
								Popular
							</NavDropdown.Item>
							<NavDropdown.Item href="/top_rated">
								Top Rated
							</NavDropdown.Item>
							<NavDropdown.Item href="/now_playing">
								Now Playing
							</NavDropdown.Item>
						</NavDropdown>
						<Nav.Link as={NavLink} to="/genres">
							Browse Genres
						</Nav.Link>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
}

export default Navigation;
