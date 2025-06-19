import { Accordion, Table } from "react-bootstrap";
import type { Actor, Movie } from "../types/API_Types";
import SinglePageAccordionContent from "./SinglePageAccordionContent";

interface SinglePageAccordionProps {
	data: Actor | Movie;
}

const SinglePageAccordion: React.FC<SinglePageAccordionProps> = ({ data }) => {
	const isActor = (data: Actor | Movie): data is Actor => {
		return (data as Actor).movie_credits !== undefined;
	};

	if (isActor(data)) {
		return (
			<>
				{/* Person Movie Actor Credits */}
				{data.movie_credits &&
					data.movie_credits.cast &&
					data.movie_credits.cast.length > 0 && (
						<Accordion flush className="single-page-accordion">
							<Accordion.Item eventKey="0">
								<Accordion.Header>Starred In</Accordion.Header>
								<Accordion.Body>
									<Table>
										<tbody>
											<tr>
												<th></th>
												<th>Movie</th>
												<th>Role</th>
											</tr>

											{data.movie_credits.cast.map(
												(credit, i) => (
													<SinglePageAccordionContent
														key={i}
														id={credit.id}
														name={credit.character}
														movie={credit.title}
														role={credit.character}
														img={credit.poster_path}
													/>
												)
											)}
										</tbody>
									</Table>
								</Accordion.Body>
							</Accordion.Item>
						</Accordion>
					)}

				{/* Person Movie Crew Credits */}
				{data.movie_credits &&
					data.movie_credits.crew &&
					data.movie_credits.crew.length > 0 && (
						<Accordion flush className="single-page-accordion">
							<Accordion.Item eventKey="1">
								<Accordion.Header>Crew Of</Accordion.Header>
								<Accordion.Body>
									<Table>
										<tbody>
											<tr>
												<th></th>
												<th>Movie</th>
												<th>Department</th>
											</tr>

											{data.movie_credits.crew.map(
												(credit, i) => (
													<SinglePageAccordionContent
														key={i}
														id={credit.id}
														movie={credit.title}
														role={credit.job}
														img={credit.poster_path}
													/>
												)
											)}
										</tbody>
									</Table>
								</Accordion.Body>
							</Accordion.Item>
						</Accordion>
					)}
			</>
		);
	} else {
		return (
			<>
				{/* Movie Actor Credits */}
				{data.credits && data.credits.cast.length > 0 && (
					<Accordion flush className="single-page-accordion">
						<Accordion.Item eventKey="0">
							<Accordion.Header>Cast</Accordion.Header>
							<Accordion.Body>
								<Table>
									<tbody>
										<tr>
											<th></th>
											<th>Name</th>
											<th>Role</th>
										</tr>

										{data.credits.cast.map((credit, i) => (
											<SinglePageAccordionContent
												key={i}
												id={credit.id}
												name={credit.name}
												role={credit.character}
												img={credit.profile_path}
											/>
										))}
									</tbody>
								</Table>
							</Accordion.Body>
						</Accordion.Item>
					</Accordion>
				)}

				{/* Movie Crew Credits */}
				{data.credits && data.credits.crew.length > 0 && (
					<Accordion flush className="single-page-accordion">
						<Accordion.Item eventKey="1">
							<Accordion.Header>Crew</Accordion.Header>
							<Accordion.Body>
								<Table>
									<tbody>
										<tr>
											<th></th>
											<th>Name</th>
											<th>Department</th>
										</tr>

										{data.credits.crew.map((credit, i) => (
											<SinglePageAccordionContent
												key={i}
												id={credit.id}
												name={credit.name}
												role={credit.job}
												img={credit.profile_path}
											/>
										))}
									</tbody>
								</Table>
							</Accordion.Body>
						</Accordion.Item>
					</Accordion>
				)}
			</>
		);
	}
};
export default SinglePageAccordion;
