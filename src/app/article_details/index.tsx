import { StaticScreenProps } from '@react-navigation/native';
import { StyleSheet, Text, View, ScrollView,  Image, Pressable } from 'react-native';
import { Article } from '../../types';

type Props = StaticScreenProps<{
    article: Article;
}>;

export default function ArticleDetailsScreen({ route }: Props) {
    const { article } = route.params;

    return (
        <ScrollView>
            <Text style={styles.title}>{article.title}</Text>
            <Text style={styles.description}>{article.description}</Text>
            <Image source={{ uri: article.urlToImage ?? '' }} style={styles.image}/>
            <View style={{ paddingHorizontal: 16, marginBottom: 8, display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontStyle: 'italic' }}> By {article.author || 'Unknown Author'}</Text>
            <Text style={{ paddingHorizontal: 16, marginBottom: 16, fontStyle: 'italic' }}>{new Date(article.publishedAt).toLocaleDateString()}</Text>
            </View>
            <View style={{ padding: 16 }}>
                <Text style={styles.content}>{article.content}</Text>
            </View>
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    image: {
        width: '100%',
        height: 250,
        marginBottom: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
        paddingHorizontal: 16
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        paddingHorizontal: 16
    },
    content: {
        fontSize: 16,
        lineHeight: 24,
    },
});