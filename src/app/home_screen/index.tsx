import { StyleSheet, Text, View, ScrollView, StatusBar, Image, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { Article, User } from '../../types';
import { fetchNewsFeed } from './api';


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
        const loadNewsFeed = async () => {
            try {
                const result = await fetchNewsFeed('apple');

                setArticles(result.articles);
            } catch (error) {
                console.error('Failed to fetch news:', error);
            }
        };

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
        <View style={styles.container}>
            {/* <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 28, marginBottom: 16 }}>Count: {count}</Text>
                <Button title="Add one" onPress={() => incrementCount()} />
            </View> */}

            <Image style={styles.heroImage} source={require('../../../assets/hero.jpg')} />

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingHorizontal: 16, marginTop: 16 }}>
                <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 16, }}>User List</Text>
                <Pressable onPress={() => navigateToSeeAll()}>
                    <Text style={styles.buttonText}>See All</Text>
                </Pressable>
            </View>

            <ScrollView style={{ marginTop: 20, width: '100%', paddingHorizontal: 16 }}>
                {userList.map(user => (
                    <Pressable key={user.id} onPress={() => navigateToProfile(user)} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
                        <Image source={user.image} style={{ width: 50, height: 50, borderRadius: 25, marginRight: 12 }} />
                        <Text>{user.name}</Text>
                    </Pressable>
                ))}
            </ScrollView>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: StatusBar.currentHeight || 0,
    },
    statusBarStyle: {
        backgroundColor: '#fff',
        // barStyle: 'dark-content',
    },
    heroImage: {
        width: '100%',
        height: 200,
        marginBottom: 16,
        // borderRadius: 16,
        borderBottomColor: '#000',
        borderBottomWidth: 2,
    },
    buttonText: {
        textDecorationLine: 'underline',
    },
});