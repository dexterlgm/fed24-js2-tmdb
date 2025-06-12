import { Route, Routes } from "react-router";
import "./assets/scss/App.scss";
import HomePage from "./pages/HomePage";
import PeoplePage from "./pages/PeoplePage";
import GenrePage from "./pages/GenrePage";
import MoviePage from "./pages/MoviePage";
import CategoryPage from "./pages/CategoryPage";
import BrowseGenresPage from "./pages/BrowseGenresPage";
import NotFoundPage from "./pages/NotFoundPage";
import Navigation from "./components/Navigation";
import { Container } from "react-bootstrap";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

function App() {
	return (
		<div id="app">
			<Navigation />
			<Container>
				<Routes>
					<Route path="/" element={<HomePage />} />
					<Route path="/movie/:id" element={<MoviePage />} />
					<Route path="/people/:id" element={<PeoplePage />} />
					<Route path="/genre/:id" element={<GenrePage />} />
					<Route path="/genres" element={<BrowseGenresPage />} />
					<Route path="/:category" element={<CategoryPage />} />

					<Route path="/*" element={<NotFoundPage />} />
				</Routes>
			</Container>

			<ReactQueryDevtools initialIsOpen={false} />
		</div>
	);
}

export default App;
