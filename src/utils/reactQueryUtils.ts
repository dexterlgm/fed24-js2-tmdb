import { QueryClient } from "@tanstack/react-query";

export const deleteInvalidQuery = (
	queryClient: QueryClient,
	key: string,
	invalidParam: string | number | undefined
) => {
	console.log(key, invalidParam);
	if (invalidParam) {
		queryClient.removeQueries({
			queryKey: [key, invalidParam],
			exact: false,
		});
	}
};
