import { useQuery } from "@tanstack/react-query";
import * as API from "../services/TMDB_API";

const useGenreMovieList = (genreId: number, page: number) => {
	return useQuery({
		queryKey: ["genre", genreId, { page: page }],
		queryFn: () => API.GetGenreMovies(genreId, page),
	});
};

export default useGenreMovieList;
