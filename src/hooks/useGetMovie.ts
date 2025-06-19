import { useQuery } from "@tanstack/react-query";
import * as API from "../services/TMDB_API";

const useGetMovie = (id: number) => {
	return useQuery({
		queryKey: ["movie", id],
		queryFn: () => API.GetMovie(id),
	});
};

export default useGetMovie;
