import { NewsApiResponse } from "../../types";

const BASE_URL = process.env.EXPO_PUBLIC_NEWS_API_URL;
const API_KEY = process.env.EXPO_PUBLIC_NEWS_API_KEY;

const getAppleNewsFeed = async (): Promise<NewsApiResponse> => {
    const response = await fetch(`${BASE_URL}/everything?q=apple&from=2026-12-26&to=2026-12-26&sortBy=popularity&apiKey=${API_KEY}`);
    const data = await response.json();
    console.log('Fetched news feed for query:', data);
    return data;
};

const fetchTeslaNewsFeed = async (): Promise<NewsApiResponse> => {
    const response = await fetch(`${process.env.BASE_URL}/everything?q=tesla&from=2026-12-26&to=2026-12-26&sortBy=popularity&apiKey=${process.env.API_KEY}`);
    const data = await response.json();
    console.log('Fetched news feed for query:', data);
    return data;
};

const fetchNewsFeed = async (query: string): Promise<NewsApiResponse> => {
    console.log('BASE URL:', BASE_URL);
    console.log('API KEY EXISTS:', !!API_KEY);
    const response = await fetch(`${BASE_URL}/everything?q=${query}&from=2026-12-26&to=2026-12-26&sortBy=popularity&apiKey=${API_KEY}`);
    const data = await response.json();
    console.log('Fetched news feed for query:', query, data);
    return data;
};

const fetchNewHeadline = async (): Promise<NewsApiResponse> => {
    const response = await fetch(`${BASE_URL}/top-headlines?country=ng&apiKey=${API_KEY}`);
    const data = await response.json();
    console.log('Fetched news headlines:', data);
    return data;
};

export { fetchNewHeadline, fetchNewsFeed, getAppleNewsFeed, fetchTeslaNewsFeed };
