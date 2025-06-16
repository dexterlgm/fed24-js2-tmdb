import { useNavigate, useParams } from "react-router";
import useCategoryMovieList from "../hooks/useCategoryMovieList";
import LoadingSpinner from "../components/LoadingSpinner";
import AlertError from "../components/Alerts/AlertError";
import { useEffect } from "react";
import MovieListItems from "../components/MovieListItems";
import useDocumentTitle from "../hooks/useDocumentTitle";

const CategoryPage = () => {
	const { category } = useParams() || "Fail";

	const navigate = useNavigate();

	useEffect(() => {
		if (
			!category ||
			!["popular", "top_rated", "now_playing"].includes(category)
		) {
			navigate("/404", {
				state: { key: "category", invalidParam: category },
			});
		}
	}, [category, navigate]);

	const { data, error, isLoading } = useCategoryMovieList(category!);

	const categoryTitle = category
		? category
				.split("_")
				.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
				.join(" ")
		: "TMDb";

	useDocumentTitle(`TMDb - ${categoryTitle}`);

	return (
		<>
			{data && category && (
				<>
					<h1 className="p-2">
						{categoryTitle}{" "}
						<span className="fs-6 text-secondary fw-lighter fst-italic">
							Showing {data.results.length} results
						</span>
					</h1>
				</>
			)}
			{isLoading && <LoadingSpinner />}{" "}
			{error && <AlertError variant="warning" err={error.message} />}
			{data && data.total_results && (
				<MovieListItems
					movies={data.results}
					isRanked={category === "top_rated" ? true : false}
				/>
			)}
		</>
	);
};

export default CategoryPage;
