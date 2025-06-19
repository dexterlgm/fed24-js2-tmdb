import { useParams } from "react-router";
import AlertError from "../components/Alerts/AlertError";
import LoadingSpinner from "../components/LoadingSpinner";
import useGetPerson from "../hooks/useGetPerson";
import SinglePageWrapper from "../components/SinglePageWrapper";

const PeoplePage = () => {
	const { id } = useParams();
	const personId = Number(id);

	const { data, error, isLoading } = useGetPerson(personId);

	console.log("People page:", data, error, isLoading);

	return (
		<>
			{data && <SinglePageWrapper data={data} type={"people"} />}

			{isLoading && <LoadingSpinner />}
			{error && <AlertError variant="warning" err={error.message} />}
		</>
	);
};

export default PeoplePage;
