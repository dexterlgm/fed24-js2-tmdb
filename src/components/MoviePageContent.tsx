import { Col, Image, Row } from "react-bootstrap";
import type { Movie } from "../types/API_Types";
import { Link } from "react-router";

interface MoviePageContentProps {
	data: Movie;
}

const MoviePageContent: React.FC<MoviePageContentProps> = ({ data }) => {
	return (
		<Row className="d-flex flex-column flex-md-row">
			<Col className="ps-5 pe-5 ps-md-2 pe-md-0" md="4">
				<Image
					fluid
					src={
						data.poster_path
							? `https://image.tmdb.org/t/p/w500/${data.poster_path}`
							: "https://placehold.co/500x750?text=No+Image"
					}
					alt={
						data.poster_path
							? `Poster for ${data.title}`
							: "Placeholder, no poster for this movie."
					}
					id="single-page-image"
				/>
			</Col>

			<Col className="ps-4 pe-4 ps-md-3 ps-lg-5" xs="12" md="7">
				<h2 className="pt-2 mb-0">{data.title}</h2>
				<p className="mb-0">
					{data.genres.map((genre) => (
						<Link
							key={genre.id}
							to={`/genre/${genre.id}`}
							className="pe-2"
						>
							{genre.name}
						</Link>
					))}
				</p>

				<p className="mb-0 movie-items-rating">
					{data.vote_average.toFixed(1)}★
				</p>

				{data.overview && <p className="pt-2">{data.overview}</p>}
			</Col>
		</Row>
	);
};

export default MoviePageContent;
