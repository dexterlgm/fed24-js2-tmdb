import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router";
import useGenreMovieList from "../hooks/useGenreMovieList";
import LoadingSpinner from "../components/LoadingSpinner";
import AlertError from "../components/Alerts/AlertError";

const GenrePage = () => {
	const navigate = useNavigate();

	const [searchParams, setSearchParams] = useSearchParams();

	const { id } = useParams();
	const genreId = Number(id);
	const [page, setPage] = useState(Number(searchParams.get("page")) || 1);

	const { data, error, isLoading } = useGenreMovieList(genreId, page);

	// Invalidate query if no results(only when invalid genre due to no search)
	useEffect(() => {
		if (data && !data.total_results) {
			navigate("/404", {
				state: { key: "genre", invalidParam: genreId },
			});
		}
	}, [data, genreId, navigate]);

	console.log("Genre page:", data, error, isLoading);

	return (
		<>
			{isLoading && <LoadingSpinner />}
			{error && <AlertError variant="warning" err={error.message} />}
		</>
	);
};

export default GenrePage;
