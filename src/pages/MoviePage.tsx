import { useParams } from "react-router";
import useGetMovie from "../hooks/useGetMovie";
import LoadingSpinner from "../components/LoadingSpinner";
import AlertError from "../components/Alerts/AlertError";
import SinglePageWrapper from "../components/SinglePageWrapper";
import useDocumentTitle from "../hooks/useDocumentTitle";

const MoviePage = () => {
	const { id } = useParams();
	const movieId = Number(id);

	const { data, error, isLoading } = useGetMovie(movieId);

	useDocumentTitle(data ? `TMDb - ${data.title}` : "TMDb");

	return (
		<>
			{data && <SinglePageWrapper data={data} type={"movie"} />}

			{isLoading && <LoadingSpinner />}
			{error && <AlertError variant="warning" err={error.message} />}
		</>
	);
};

export default MoviePage;
