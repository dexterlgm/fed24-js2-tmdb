import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { deleteInvalidQuery } from "../utils/reactQueryUtils";
import useDocumentTitle from "../hooks/useDocumentTitle";

const NotFoundPage = () => {
	const queryClient = useQueryClient();
	const location = useLocation();
	const key = location.state?.key;
	const invalidParam = location.state?.invalidParam;
	const navigate = useNavigate();

	useEffect(() => {
		if (key && invalidParam) {
			deleteInvalidQuery(queryClient, key, invalidParam);
		}

		if (location.pathname !== "/404") navigate("/404");
	}, [key, invalidParam, queryClient, location.pathname, navigate]);

	useDocumentTitle(`TMDb - 404`);

	return <div>NotFoundPage</div>;
};

export default NotFoundPage;
