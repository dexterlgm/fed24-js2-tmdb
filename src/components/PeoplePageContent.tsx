import { Col, Image, Row } from "react-bootstrap";
import type { Actor } from "../types/API_Types";

interface PeoplePageContentProps {
	data: Actor;
}

const PeoplePageContent: React.FC<PeoplePageContentProps> = ({ data }) => {
	return (
		<Row className="d-flex flex-column flex-md-row">
			<Col className="ps-5 pe-5 ps-md-2 pe-md-0" md="4">
				<Image
					fluid
					src={
						data.profile_path
							? `https://image.tmdb.org/t/p/w500/${data.profile_path}`
							: "https://placehold.co/500x750?text=No+Image"
					}
					alt={
						data.profile_path
							? `Photo of ${data.name}`
							: "Placeholder, no picture for this person."
					}
					id="single-page-image"
				/>
			</Col>

			<Col className="ps-4 pe-4 ps-md-3 ps-lg-5" xs="12" md="7">
				<h2 className="pt-2 mb-0">{data.name}</h2>
				<p className="text-secondary mb-0">
					{data.known_for_department}
				</p>
				{data.place_of_birth && (
					<p className="text-secondary">{data.place_of_birth}</p>
				)}

				{data.biography ? (
					<p>{data.biography}</p>
				) : (
					<p className="text-secondary">No biography.</p>
				)}
			</Col>
		</Row>
	);
};

export default PeoplePageContent;
