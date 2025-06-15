import { useNavigate, useParams } from "react-router";
import useCategoryMovieList from "../hooks/useCategoryMovieList";
import LoadingSpinner from "../components/LoadingSpinner";
import AlertError from "../components/Alerts/AlertError";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

const CategoryPage = () => {
	const { category } = useParams() || "Fail";

	const queryClient = useQueryClient();
	const [queryEnabled, setQueryEnabled] = useState(true);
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
	}, [setQueryEnabled, category, navigate, queryClient]);

	console.log(category);
	const { data, error, isLoading } = useCategoryMovieList(
		category!,
		queryEnabled
	);
	console.log(data, error, isLoading);

	return (
		<>
			{isLoading && <LoadingSpinner />}{" "}
			{error && <AlertError variant="warning" err={error.message} />}
		</>
	);
};

export default CategoryPage;
