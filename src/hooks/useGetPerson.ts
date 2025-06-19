import { useQuery } from "@tanstack/react-query";
import * as API from "../services/TMDB_API";

const useGetPerson = (id: number) => {
	return useQuery({
		queryKey: ["person", id],
		queryFn: () => API.GetPerson(id),
	});
};

export default useGetPerson;
