import { ImageSourcePropType } from "react-native";

export interface User {
    id: number;
    name: string;
    image?: ImageSourcePropType;
}

export interface NewsApiResponse {
    status: string;
    totalResults: number;
    articles: Article[];
}

export interface Article {
    id: number;
    title: string;
    description: string;
    image?: ImageSourcePropType;
    publishedAt: string;
}