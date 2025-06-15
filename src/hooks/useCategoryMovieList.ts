import { useQuery } from "@tanstack/react-query";
import * as API from "../services/TMDB_API";

const useCategoryMovieList = (category: string, enabled = true) => {
	return useQuery({
		queryKey: ["category", category],
		queryFn: () => API.GetCategoryMovies(category),
		enabled,
	});
};

export default useCategoryMovieList;
