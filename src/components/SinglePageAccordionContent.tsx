import { Image } from "react-bootstrap";
import { Link } from "react-router";

interface SinglePageAccordionContentProps {
	id: number;
	name?: string;
	role: string;
	img: string;
	movie?: string;
}

const SinglePageAccordionContent: React.FC<SinglePageAccordionContentProps> = ({
	id,
	name,
	role,
	img,
	movie,
}) => {
	return (
		<tr className="align-middle">
			<td>
				<Image
					className="accordion-image"
					src={
						img
							? `https://image.tmdb.org/t/p/w500/${img}`
							: "https://placehold.co/292x438?text=No+Image"
					}
					alt={
						img
							? `Image of ${name}`
							: "Placeholder, no image for this person"
					}
				/>
			</td>
			<td>
				{movie ? (
					<Link to={`/movie/${id}`}>{movie}</Link>
				) : (
					<Link to={`/people/${id}`}>{name}</Link>
				)}
			</td>
			<td>{role}</td>
		</tr>
	);
};

export default SinglePageAccordionContent;
