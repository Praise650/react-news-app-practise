import { ImageSourcePropType } from "react-native";

export interface User {
    id: number;
    name: string;
    image?: ImageSourcePropType;
}

export interface NewsSource {
    id: string | null;
    name: string;
}

export interface Article {
    source: NewsSource;
    author: string | null;
    title: string;
    description: string | null;
    url: string;
    urlToImage: string | null;
    publishedAt: string;
    content: string | null;
}

export interface NewsApiResponse {
    status: string;
    totalResults: number;
    articles: Article[];
}