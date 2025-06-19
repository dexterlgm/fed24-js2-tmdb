import { Card } from "react-bootstrap";
import type { Actor, Movie } from "../types/API_Types";
import SinglePageAccordion from "./SinglePageAccordion";
import MoviePageContent from "./MoviePageContent";
import PeoplePageContent from "./PeoplePageContent";

interface SinglePageWrapperProps {
	data: Actor | Movie;
	type: string;
}

const SinglePageWrapper: React.FC<SinglePageWrapperProps> = ({
	data,
	type,
}) => {
	return (
		<>
			<Card>
				<Card.Body>
					{type === "movie" ? (
						<MoviePageContent data={data as Movie} />
					) : (
						<PeoplePageContent data={data as Actor} />
					)}
					<SinglePageAccordion data={data} />
				</Card.Body>
			</Card>
		</>
	);
};

export default SinglePageWrapper;
