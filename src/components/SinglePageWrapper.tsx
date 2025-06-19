import type { Actor, Movie } from "../types/API_Types";
import SinglePageAccordion from "./SinglePageAccordion";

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
			<SinglePageAccordion data={data} />
		</>
	);
};

export default SinglePageWrapper;
