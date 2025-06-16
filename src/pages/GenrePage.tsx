import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router";
import useGenreMovieList from "../hooks/useGenreMovieList";
import LoadingSpinner from "../components/LoadingSpinner";
import AlertError from "../components/Alerts/AlertError";
import MovieListItems from "../components/MovieListItems";
import { useQueryClient } from "@tanstack/react-query";
import type { GenreList } from "../types/API_Types";
import BrowsePagination from "../components/BrowsePagination";
import useDocumentTitle from "../hooks/useDocumentTitle";

const GenrePage = () => {
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const genreList: GenreList | undefined = queryClient.getQueryData([
		"genreList",
	]);

	const [searchParams, setSearchParams] = useSearchParams();

	const { id } = useParams();
	const genreId = Number(id);
	const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
	const [genreName, setGenreName] = useState("");

	const { data, error, isLoading } = useGenreMovieList(genreId, page);

	// Invalidate query if no results(only when invalid genre due to no search)
	useEffect(() => {
		if (data && !data.total_results) {
			navigate("/404", {
				state: { key: "genre", invalidParam: genreId },
			});
		}
	}, [data, genreId, navigate]);

	// The the name of the genre from the navbars query
	useEffect(() => {
		console.log("genrelist:", genreList);

		if (genreList) {
			const genre = genreList.genres.find(
				(genre) => genre.id === genreId
			);
			setGenreName(genre ? genre.name : "");
		}
	}, [genreList, genreId]);

	console.log("Genre page:", data, error, isLoading);

	useEffect(() => {
		setPage(Number(searchParams.get("page")) || 1);
	}, [searchParams]);

	const handlePageSwitch = (pageNum: string) => {
		setSearchParams({ page: pageNum });
	};

	useDocumentTitle(`TMDb - ${genreName}`);

	return (
		<>
			{data && (
				<>
					<h1 className="p-2">
						{genreName}{" "}
						<span className="fs-6 text-secondary fw-lighter fst-italic">
							Showing {data.total_results} results
						</span>
					</h1>
				</>
			)}

			{isLoading && <LoadingSpinner />}
			{error && <AlertError variant="warning" err={error.message} />}

			{data && data.total_results && (
				<MovieListItems movies={data.results} isRanked={false} />
			)}

			{data && data.total_results && (
				<BrowsePagination
					page={data.page}
					last_page={data.total_pages <= 500 ? data.total_pages : 500}
					onPageSwitch={handlePageSwitch}
				/>
			)}
		</>
	);
};

export default GenrePage;
