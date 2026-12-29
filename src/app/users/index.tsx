import { StyleSheet, Text, View, ScrollView, StatusBar, Image, Pressable, ActivityIndicator } from 'react-native';
import { User } from '../../types';
import GridLayout from '../../components/GridLayout';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
    const navigation = useNavigation();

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

    const navigateToProfile = (user: User) => {
        console.log('Navigating to profile of:', user.name);
        navigation.navigate('Profile', { name: user.name });
    };

    const navigateToSeeAll = () => {
        console.log('Navigating to see all users');
        navigation.navigate('Users', { userList: userList });
    };

    return (
        <ScrollView>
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
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingHorizontal: 16, marginTop: 16 }}>
                <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 16, }}>User List</Text>
                <Pressable onPress={() => navigateToSeeAll()}>
                    <Text style={styles.buttonText}>See All</Text>
                </Pressable>
            </View>


            {/* <ScrollView style={{ marginTop: 20, width: '100%', paddingHorizontal: 16 }}> */}
            {userList.map(user => (
                <Pressable key={user.id} onPress={() => navigateToProfile(user)} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
                    <Image source={user.image} style={{ width: 50, height: 50, borderRadius: 25, marginRight: 12 }} />
                    <Text>{user.name}</Text>
                </Pressable>
            ))}
            {/* </ScrollView> */}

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
