import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { useLocation } from "react-router";

const NotFoundPage = () => {
	const location = useLocation();
	const queryClient = useQueryClient();
	const key = location.state?.key;
	const invalidParam = location.state?.invalidParam;

	useEffect(() => {
		if (invalidParam) {
			queryClient.removeQueries({
				queryKey: [key, invalidParam],
				exact: true,
			});
		}
	}, [key, invalidParam, queryClient]);

	return <div>NotFoundPage</div>;
};

export default NotFoundPage;
