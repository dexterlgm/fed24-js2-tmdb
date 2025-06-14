import { useQuery } from "@tanstack/react-query";
import * as API from "../services/TMDB_API";

const useGenreList = () => {
	return useQuery({
		queryKey: ["genreList"],
		queryFn: API.ListGenres,
	});
};

export default useGenreList;
