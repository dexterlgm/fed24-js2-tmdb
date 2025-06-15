import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { useLocation } from "react-router";
import { deleteInvalidQuery } from "../utils/reactQueryUtils";

const NotFoundPage = () => {
	const queryClient = useQueryClient();
	const location = useLocation();
	const key = location.state?.key;
	const invalidParam = location.state?.invalidParam;

	useEffect(() => {
		deleteInvalidQuery(queryClient, key, invalidParam);
	}, [key, invalidParam, queryClient]);

	return <div>NotFoundPage</div>;
};

export default NotFoundPage;
