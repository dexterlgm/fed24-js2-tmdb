import { Card, Col, Row } from "react-bootstrap";
import type { Movies } from "../types/API_Types";
import { Link } from "react-router";

interface MovieListItemsProps {
	movies: Movies[];
	isRanked: boolean;
}

const MovieListItems: React.FC<MovieListItemsProps> = ({
	movies,
	isRanked,
}) => {
	return (
		<Row className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 gx-2 gy-3">
			{movies.map((movie, rank) => (
				<Col key={movie.id}>
					<Card className="p-0 h-100 d-flex flex-column">
						{isRanked && (
							<div className="position-absolute movie-rank text-center">
								<p
									className="m-0 fst-italic fw-bold"
									aria-label={`Ranked number ${
										rank + 1
									} in this category`}
								>
									{rank + 1}
								</p>
							</div>
						)}

						<Link to={`/movie/${movie.id}`}>
							<Card.Img
								variant="top"
								src={
									movie.poster_path
										? `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
										: "https://placehold.co/500x750?text=No+Poster"
								}
								alt={
									movie.poster_path
										? `Poster for ${movie.title}`
										: "Placeholder, no poster for this movie"
								}
								className="movie-list-img"
							/>
						</Link>
						<Card.Body className="d-flex flex-column p-0">
							<Card.Title className="ps-3 pe-2 pt-2 m-0">
								<Link
									to={`/movie/${movie.id}`}
									className="link-body-emphasis link-underline link-underline-opacity-0"
								>
									{movie.title}
								</Link>
								<br />{" "}
								<span
									className="text-secondary fs-6 "
									aria-label={`Released in ${movie.release_date.slice(
										0,
										4
									)}`}
								>
									{movie.release_date.slice(0, 4)}
								</span>
							</Card.Title>

							<span className="fs-6 pt-0 pb-2 px-3 mt-auto d-flex justify-content-end">
								<span
									className="movie-items-rating"
									aria-label={`Rated ${movie.vote_average} out of ten`}
								>
									{movie.vote_average.toFixed(1)}★
								</span>
							</span>
						</Card.Body>
					</Card>
				</Col>
			))}
		</Row>
	);
};

export default MovieListItems;
