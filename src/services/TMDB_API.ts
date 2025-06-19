import axios from "axios";
import {
	type Actor,
	type GenreList,
	type Movie,
	type MovieList,
} from "../types/API_Types";

const BASE_URL = "https://api.themoviedb.org/3";
const API_Token: string = import.meta.env.VITE_API_TOKEN || "";

const config = {
	headers: { Authorization: `Bearer ${API_Token}` },
};

// Get films from specific category (popular, top_rated, etc.)
export const GetCategoryMovies = async (category: string) => {
	const res = await axios.get<MovieList>(
		`${BASE_URL}/movie/${category}?include_adult=false&language=en-US&page=1`,
		config
	);

	return res.data;
};

// Get a single movie by ID
export const GetMovie = async (id: number) => {
	const res = await axios.get<Movie>(
		`${BASE_URL}/movie/${id}?append_to_response=credits&language=en-US`,
		config
	);

	return res.data;
};

// Get names and IDs of every genre
export const ListGenres = async () => {
	const res = await axios.get<GenreList>(
		`${BASE_URL}/genre/movie/list?language=en-US`,
		config
	);

	return res.data;
};

// Get movies by the ID of their genre
export const GetGenreMovies = async (id: number, page: number) => {
	const res = await axios.get<MovieList>(
		`${BASE_URL}/discover/movie?include_adult=false&include_video=false&language=en-US&page=${page}&sort_by=popularity.desc&with_genres=${id}`,
		config
	);

	return res.data;
};

// Get a person by their ID
export const GetPerson = async (id: number) => {
	const res = await axios.get<Actor>(
		`${BASE_URL}/person/${id}?append_to_response=movie_credits&language=en-US`,
		config
	);

	return res.data;
};
