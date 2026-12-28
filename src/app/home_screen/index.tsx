import { StyleSheet, Text, View, ScrollView, StatusBar, Image, Pressable, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { Article, User } from '../../types';
import { fetchNewsFeed } from './api';
import GridLayout from '../../components/GridLayout';


export default function HomeScreen() {
    const navigation = useNavigation();
    const [count, setCount] = useState<number>(0);
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const incrementCount = () => {
        setCount(count + 1);
        console.log('Count incremented to:', count + 1);
    }

    const navigateToProfile = (user: User) => {
        console.log('Navigating to profile of:', user.name);
        navigation.navigate('Profile', { name: user.name });
    };

    const navigateToSeeAll = () => {
        console.log('Navigating to see all users');
        navigation.navigate('Users', { userList: userList });
    };

    useEffect(() => {
        setLoading(true);
        const loadNewsFeed = async () => {
            try {
                const result = await fetchNewsFeed('apple');

                setArticles(result.articles);
                setLoading(false);
                console.log(result.articles[0].description);
            } catch (error) {
                console.error('Failed to fetch news:', error);
                setError('Unable to load news. Please try again.');
            } finally {
                setLoading(false);
            }
        }

        loadNewsFeed();
    }, []);

    const userList: User[] = [
        { id: 1, name: 'John Doe', image: require('../../../assets/users/user-1.jpg') },
        { id: 2, name: 'Jane Smith', image: require('../../../assets/users/user-2.jpg') },
        { id: 3, name: 'Alice Johnson', image: require('../../../assets/users/user-3.jpg') },
        { id: 4, name: 'Bob Brown', image: require('../../../assets/users/user-2.jpg') },
        { id: 5, name: 'Charlie Davis', image: require('../../../assets/users/user-3.jpg') },
        { id: 6, name: 'David Wilson', image: require('../../../assets/users/user-1.jpg') },
        { id: 7, name: 'Emma Thompson', image: require('../../../assets/users/user-2.jpg') },
        { id: 8, name: 'Frank Wright', image: require('../../../assets/users/user-3.jpg') },
    ];

    return (
        <ScrollView>
            <View style={styles.container}>
                {/* <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: 28, marginBottom: 16 }}>Count: {count}</Text>
                    <Button title="Add one" onPress={() => incrementCount()} />
                </View> */}

                <Image style={styles.heroImage} source={require('../../../assets/hero.jpg')} />

                <GridLayout
                    data={userList}
                    columns={2}
                    gap={16}
                    keyExtractor={(user) => user.id.toString()}
                    renderItem={(user) => (
                        <View style={styles.userCard}>
                            {user.image && (
                                <Image
                                    source={user.image}
                                    style={styles.userImage}
                                />
                            )}

                            <Text>{user.name}</Text>
                        </View>
                    )}
                />

                <GridLayout
                    data={articles}
                    columns={2}
                    gap={12}
                    keyExtractor={(article) => article.url}
                    renderItem={(article) => (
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
                    )}
                />

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingHorizontal: 16, marginTop: 16 }}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 16, }}>User List</Text>
                    <Pressable onPress={() => navigateToSeeAll()}>
                        <Text style={styles.buttonText}>See All</Text>
                    </Pressable>
                </View>


                {loading ? <ActivityIndicator
                    size="large"
                    color="#007AFF"
                    style={{ marginTop: 30 }}
                /> :
                    <ScrollView style={{ marginTop: 20, width: '100%', paddingHorizontal: 16 }}>
                        {userList.map(user => (
                            <Pressable key={user.id} onPress={() => navigateToProfile(user)} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
                                <Image source={user.image} style={{ width: 50, height: 50, borderRadius: 25, marginRight: 12 }} />
                                <Text>{user.name}</Text>
                            </Pressable>
                        ))}
                    </ScrollView>
                }

                <View style={styles.newsSection}>
                    <Text style={styles.sectionTitle}>Latest News</Text>

                    {loading ? (
                        <ActivityIndicator size="large" color="#007AFF" />
                    ) : error ? (
                        <Text>{error}</Text>
                    ) : (
                        <Text>
                            {articles.length} articles loaded
                        </Text>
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

    buttonText: {
        textDecorationLine: 'underline',
    },

    userCard: {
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

    userImage: {
        width: 80,
        height: 80,
        borderRadius: 40,
        marginBottom: 10,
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
    },
});
