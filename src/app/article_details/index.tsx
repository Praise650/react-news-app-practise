import { StaticScreenProps } from '@react-navigation/native';
import { StyleSheet, Text, View, ScrollView, StatusBar, Image, Pressable, ActivityIndicator } from 'react-native';
import { Article } from '../../types';

type Props = StaticScreenProps<{
  article: Article;
}>;

export default function ArticleDetailsScreen({ route }: Props) {
    const { article } = route.params;

    return (
        <View>
            <Text>{article.title}</Text>
            <Text>{article.content}</Text>
        </View>
    );
}
