import { useNavigate, useParams } from "react-router";
import useCategoryMovieList from "../hooks/useCategoryMovieList";
import LoadingSpinner from "../components/LoadingSpinner";
import AlertError from "../components/Alerts/AlertError";
import { useEffect } from "react";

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
	console.log("Category page:", data, error, isLoading);

	return (
		<>
			{isLoading && <LoadingSpinner />}{" "}
			{error && <AlertError variant="warning" err={error.message} />}
		</>
	);
};

export default CategoryPage;
