export interface Movie {
	id: number;
	title: string;
	overview: string;
	vote_average: number;
	poster_path?: string;
	genres: [
		{
			id: number;
			name: string;
		}
	];
	production_companies: [
		{
			logo_path: string;
			name: string;
		}
	];
	credits: {
		cast: [
			{
				id: number;
				name: string;
				character: string;
				profile_path: string;
			}
		];
		crew: [
			{
				id: number;
				name: string;
				job: string;
				profile_path: string;
			}
		];
	};
}

export interface Actor {
	id: number;
	name: string;
	biography?: string;
	known_for_department: string;
	place_of_birth?: string;
	profile_path?: string;
	movie_credits: {
		cast?: [
			{
				id: number;
				title: string;
				release_date: string;
				character: string;
				poster_path: string;
			}
		];
		crew?: [
			{
				id: number;
				title: string;
				release_date: string;
				job: string;
				poster_path: string;
			}
		];
	};
}

export interface Movies {
	id: number;
	title: string;
	vote_average: number;
	poster_path?: string;
	release_date: string;
}
export interface MovieList {
	page: number;
	total_pages: number;
	total_results: number;
	results: Movies[];
}

export interface GenreList {
	genres: [
		{
			id: number;
			name: string;
		}
	];
}
