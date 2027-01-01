import { StyleSheet, Text, View, ScrollView, StatusBar, Image, Pressable, ActivityIndicator, TextInput, ImageSourcePropType } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { Article } from '../../types';
import { fetchNewsFeed, fetchNewsHeadline } from './api';
import GridLayout from '../../components/GridLayout';
import NewsCarousel from '../../components/CarouselLayout';


export default function HomeScreen() {
    const navigation = useNavigation();
    const [latestNews, setLatestNews] = useState<Article[]>([]);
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
        const loadNewsHeadline = async () => {
            try {
                const result = await fetchNewsHeadline('ng');
                // Limit to 4 articles
                const articles = result.articles.slice(0, 6);

                setLatestNews(articles);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch news:', error);
                setError('Unable to load news. Please try again.');
            } finally {
                setLoading(false);
            }
        }

        loadNewsHeadline();
    }, []);

    const loadNewsbyCategory = (keyword?: string) => {
        setLoading(true);
        const loadNews = async () => {
            try {
                const result = await fetchNewsFeed(keyword ?? categories[0]);
                const articles = result.articles.slice(0, 4);
                setArticles(articles);
            } catch (error) {
                console.error('Failed to fetch news:', error);
                setError('Unable to load news. Please try again.');
            } finally {
                setLoading(false);
            }
        }

        loadNews();
    };

    const categories: string[] = ["For you", "Technology", "Health", "Business"];

    return (
        <ScrollView>
            <View style={styles.container}>
                <TextInput
                    placeholder="US government"
                    style={styles.input}
                    onChangeText={(text) => console.log(text)}
                />

                // carousel goes here
                <Text style={[styles.headerTitle, { marginBottom: 8 }]}>Latest News</Text>
                <NewsCarousel
                    data={latestNews}
                    renderItem={(item, index) => (
                        <Pressable key={index} style={{}} onPress={() => viewFullArticle(item)}>
                            {item.urlToImage ? (
                                <Image
                                    source={{ uri: item.urlToImage }}
                                    style={styles.heroImage}
                                    resizeMode="cover"
                                />
                            ) : (
                                <View style={[styles.heroImage, { backgroundColor: '#eee' }]} />
                            )}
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
                        <Pressable key={category}
                            onPress={() => {
                                loadNewsbyCategory(category.toLowerCase())
                                console.log(`Selected category: ${category}`)
                            }}>
                            <Text style={styles.categoryText}>{category}</Text>
                        </Pressable>
                    ))}
                </View>


                //news article header
                <View style={styles.newsSection}>
                    <View style={styles.newsSectionHeader}>
                        <Text style={styles.newsSectionTitle}>For you</Text>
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
        paddingHorizontal: 16,
    },
    heroImage: {
        width: '100%',
        height: 200,
        marginBottom: 16,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        marginBottom: 16,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    buttonText: {
        textDecorationLine: 'underline',
    },

    newsSection: {
        gap: 12,
        display: 'flex',
        flexDirection: 'column',
    },
    newsSectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // paddingHorizontal: 16,
        marginBottom: 16,
    },
    newsSectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },


    categorySection: {
        // gap: 12,
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'nowrap',
        justifyContent: 'space-between',
        marginVertical: 16,
    },
    categoryText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
        backgroundColor: '#f0f0f0',
        borderRadius: 12,
        padding: 8,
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
});
