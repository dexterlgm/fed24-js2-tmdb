import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { NavLink } from "react-router";
import ThemeToggle from "./ThemeToggle";
import useGenreList from "../hooks/useGenreList";

function Navigation() {
	const { data: genreList, error, isLoading } = useGenreList();
	console.log(genreList, error, isLoading);

	if (error) {
		throw new Error(
			`Error occurred while fetching genres. ${error.message}`
		);
	}

	return (
		<Navbar expand="sm" className="bg-body-tertiary">
			<Container fluid className="px-4 align-content-start">
				<Container
					className="m-0 align-middle"
					id="brand-theme-wrapper"
				>
					<Navbar.Brand
						as={NavLink}
						to={"/"}
						className="align-middle"
					>
						TMDb
					</Navbar.Brand>
					<ThemeToggle />
				</Container>
				<Navbar.Toggle aria-controls="basic-navbar-nav" />
				<Navbar.Collapse id="basic-navbar-nav">
					<Nav className=" nav-underline">
						<NavDropdown title="Movies" id="movies-nav-dropdown">
							<NavDropdown.Item as={NavLink} to={"/popular"}>
								Popular
							</NavDropdown.Item>
							<NavDropdown.Item as={NavLink} to={"/top_rated"}>
								Top Rated
							</NavDropdown.Item>
							<NavDropdown.Item as={NavLink} to={"/now_playing"}>
								Now Playing
							</NavDropdown.Item>
						</NavDropdown>

						<NavDropdown title="Genres" id="genres-nav-dropdown">
							{isLoading && (
								<NavDropdown.Item>Loading...</NavDropdown.Item>
							)}

							{error && (
								<NavDropdown.Item>
									Error! Check console.
								</NavDropdown.Item>
							)}

							{genreList &&
								genreList.genres.map((genre) => (
									<NavDropdown.Item
										key={genre.id}
										as={NavLink}
										to={`/genre/${genre.id}`}
									>
										{genre.name}
									</NavDropdown.Item>
								))}
						</NavDropdown>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
}

export default Navigation;
