import { useState } from "react";
import { useParams, useSearchParams } from "react-router";
import useGenreMovieList from "../hooks/useGenreMovieList";

const GenrePage = () => {
	const [searchParams, setSearchParams] = useSearchParams();

	const { id } = useParams();
	const [page, setPage] = useState(Number(searchParams.get("page")) || 1);

	const { data, error, isLoading } = useGenreMovieList(id, page);
	console.log("Genre page:", data, error, isLoading);

	return <div>GenrePage</div>;
};

export default GenrePage;
