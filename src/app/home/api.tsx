import { NewsApiResponse } from "../../types";

const BASE_URL = process.env.EXPO_PUBLIC_NEWS_API_URL;
const API_KEY = process.env.EXPO_PUBLIC_NEWS_API_KEY;

const fetchNewsFeed = async (query: string): Promise<NewsApiResponse> => {
    console.log('BASE URL:', BASE_URL);
    console.log('API KEY EXISTS:', !!API_KEY);
    const response = await fetch(`${BASE_URL}/everything?q=${query}&from=2026-12-26&to=2026-12-26&sortBy=popularity&apiKey=${API_KEY}`);
    const data = await response.json();
    console.log('Fetched news feed for query:', query, data);
    return data;
};

const fetchNewsHeadline = async (country: string): Promise<NewsApiResponse> => {
    console.log('BASE URL:', BASE_URL);
    console.log('API KEY EXISTS:', !!API_KEY);
    const response = await fetch(`${BASE_URL}/top-headlines?country=${country}&apiKey=${API_KEY}`);
    const data = await response.json();
    console.log('Fetched news headlines:', data);
    return data;
};

export { fetchNewsHeadline, fetchNewsFeed };
