import { NewsApiResponse } from "../../types";

const getAppleNewsFeed = async (): Promise<NewsApiResponse> => {
    const response = await fetch(`${process.env.BASE_URL}/everything?q=apple&from=2026-12-26&to=2026-12-26&sortBy=popularity&apiKey=${process.env.API_KEY}`);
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
    const response = await fetch(`${process.env.BASE_URL}/everything?q=${query}&from=2026-12-26&to=2026-12-26&sortBy=popularity&apiKey=${process.env.API_KEY}`);
    const data = await response.json();
    console.log('Fetched news feed for query:', query, data);
    return data;
};



export { fetchNewsFeed, getAppleNewsFeed, fetchTeslaNewsFeed };
