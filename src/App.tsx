import { Route, Routes } from "react-router";
import "./assets/scss/App.scss";
import HomePage from "./pages/HomePage";
import PeoplePage from "./pages/PeoplePage";
import GenrePage from "./pages/GenrePage";
import MoviePage from "./pages/MoviePage";
import CategoryPage from "./pages/CategoryPage";
import NotFoundPage from "./pages/NotFoundPage";
import Navigation from "./components/Navigation";
import { Container } from "react-bootstrap";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Footer from "./components/Footer";
import { ThemeContextProvider } from "./context/ThemeContextProvider";

function App() {
	return (
		<div id="app">
			<ThemeContextProvider>
				<Navigation />
				<Container id="content">
					<Routes>
						<Route path="/" element={<HomePage />} />
						<Route path="/movie/:id" element={<MoviePage />} />
						<Route path="/people/:id" element={<PeoplePage />} />
						<Route path="/genre/:id" element={<GenrePage />} />
						<Route path="/:category" element={<CategoryPage />} />

						<Route path="/404" element={<NotFoundPage />} />
						<Route path="*" element={<NotFoundPage />} />
					</Routes>
				</Container>
				<Footer />

				<ReactQueryDevtools initialIsOpen={false} />
			</ThemeContextProvider>
		</div>
	);
}

export default App;
