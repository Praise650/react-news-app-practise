import { ImageSourcePropType } from "react-native";

export interface User {
    id: number;
    name: string;
    image?: ImageSourcePropType;
}