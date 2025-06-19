import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { deleteInvalidQuery } from "../utils/reactQueryUtils";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { Container } from "react-bootstrap";

const NotFoundPage = () => {
	interface LocationStateParams {
		key: string;
		invalidParam: string | number;
	}

	const queryClient = useQueryClient();
	// const location = useLocation();
	// const key: string = location.state?.key;
	// const invalidParam: string | number = location.state?.invalidParam;

	const location = useLocation();

	const state = location.state as LocationStateParams | undefined;

	const key = state?.key;
	const invalidParam = state?.invalidParam;
	const navigate = useNavigate();

	useEffect(() => {
		if (key && invalidParam) {
			deleteInvalidQuery(queryClient, key, invalidParam);
		}

		if (location.pathname !== "/404") navigate("/404");
	}, [key, invalidParam, queryClient, location.pathname, navigate]);

	useDocumentTitle(`TMDb - 404`);

	return (
		<Container
			fluid
			className="d-flex flex-grow-1 align-items-center justify-content-center flex-column text-center"
		>
			<h1>Page not found!</h1>
			<h4>We couldn't find the page you were looking for.</h4>
			<Link to={"/"}>Go Home</Link>
		</Container>
	);
};

export default NotFoundPage;
