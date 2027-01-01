import { StaticScreenProps } from '@react-navigation/native';
import { useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, StatusBar, Image, Pressable, ActivityIndicator } from 'react-native';
import { fetchNewsFeed } from '../home/api';

type Props = StaticScreenProps<{
    name: string;
}>;

export default function DiscoverScreen() {

    useEffect(()=>{
        const fetchMoreArticles = async () => {
            const articles = await fetchNewsFeed("For you");
            
        };
    }, [])
    
    const nicheTopics = ['apples', 'tesla', 'bitcoin']
    return (
        <View>
            <Text>More Articles</Text>
            //section for countries

            //section for nicheTopics

            //section for categories
        </View>
    );
}