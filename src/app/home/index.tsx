import { StyleSheet, Text, View, ScrollView, StatusBar, Image, Pressable, ActivityIndicator, TextInput, ImageSourcePropType } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { Article } from '../../types';
import { fetchNewsFeed } from './api';
import GridLayout from '../../components/GridLayout';
import NewsCarousel from '../../components/CarouselLayout';


export default function HomeScreen() {
    const navigation = useNavigation();
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const navigateToSeeAll = () => {
        console.log('Navigating to see more articles');
        navigation.navigate('MoreArticles');
    };

    const viewFullArticle = (article: Article) => {
        console.log('See full article details');
        navigation.navigate('ArticleDetails', { article: article });
    };

    useEffect(() => {
        setLoading(true);
        const loadNewsFeed = async () => {
            try {
                const result = await fetchNewsFeed('apple');
                // Limit to 4 articles
                const articles = result.articles.slice(0, 4);

                setArticles(articles);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch news:', error);
                setError('Unable to load news. Please try again.');
            } finally {
                setLoading(false);
            }
        }

        loadNewsFeed();
    }, []);

    const categories: string[] = ["For you", "Technology", "Health", "Business"];

    const carousels: ImageSourcePropType[] = [
        require('../../../assets/hero.jpg'),
        require('../../../assets/hero.jpg'),
        require('../../../assets/hero.jpg'),
        require('../../../assets/hero.jpg'),
        require('../../../assets/hero.jpg'),
        require('../../../assets/hero.jpg'),
    ];

    return (
        <ScrollView>
            <View style={styles.container}>
                <TextInput
                    placeholder="Enter your name"
                    style={styles.input}
                />

                // carousel goes here
                <Text style={[styles.sectionTitle, {paddingHorizontal: 16}]}>Latest News</Text>
                <NewsCarousel
                    data={carousels}
                    renderItem={(carousel, index) => (
                        <Pressable key={index}>
                            <Image
                                source={carousel}
                                style={styles.heroImage}
                                resizeMode="cover"
                            />
                        </Pressable>
                    )}
                    keyExtractor={(_, index) => index.toString()}
                    showDots={true}
                    dotsGap={12}
                    dotsWidth={15}
                />

                //categories goes here
                <View style={styles.categorySection}>
                    {categories.map((category) => (
                        <Pressable key={category} onPress={() => console.log(`Selected category: ${category}`)}>
                            <Text style={styles.categoryText}>{category}</Text>
                        </Pressable>
                    ))}
                </View>


                //news article header
                <View style={styles.newsSection}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Latest News</Text>
                        <Pressable onPress={() => navigateToSeeAll()}>
                            <Text style={styles.buttonText}>See All</Text>
                        </Pressable>
                    </View>
                    {loading ? (
                        <ActivityIndicator size="large" color="#007AFF" />
                    ) : error ? (
                        <Text>{error}</Text>
                    ) : (
                        <GridLayout
                            data={articles}
                            columns={2}
                            gap={12}
                            keyExtractor={(article) => article.url}
                            renderItem={(article) => (
                                <Pressable
                                    onPress={() => viewFullArticle(article)}
                                >
                                    <View style={styles.articleCard}>
                                        {article.urlToImage && (
                                            <Image
                                                source={{ uri: article.urlToImage }}
                                                style={styles.articleImage}
                                            />
                                        )}

                                        <Text numberOfLines={2}>
                                            {article.title}
                                        </Text>
                                    </View>
                                </Pressable>
                            )}
                        />
                    )}
                </View>
            </View>
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: StatusBar.currentHeight || 0,
    },
    heroImage: {
        width: '100%',
        height: 200,
        marginBottom: 16,
    },
    buttonText: {
        textDecorationLine: 'underline',
    },
    articleCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },

    articleImage: {
        width: 80,
        height: 80,
        borderRadius: 40,
        marginBottom: 10,
    },

    newsSection: {
        padding: 16,
        gap: 12,
        display: 'flex',
        flexDirection: 'column',
    },

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginBottom: 16,
    },

    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        marginBottom: 16,
    },
    categorySection: {
        padding: 16,
        marginHorizontal: 16,
        gap: 12,
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    categoryText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
        backgroundColor: '#f0f0f0',
        borderRadius: 12,
        padding: 8,
    }
});
