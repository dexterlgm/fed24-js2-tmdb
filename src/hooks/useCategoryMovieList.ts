import { useQuery } from "@tanstack/react-query";
import * as API from "../services/TMDB_API";

const useCategoryMovieList = (category: string) => {
	return useQuery({
		queryKey: ["category", category],
		queryFn: () => API.GetCategoryMovies(category),
	});
};

export default useCategoryMovieList;
