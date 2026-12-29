import { StaticScreenProps } from '@react-navigation/native';
import { StyleSheet, Text, View, ScrollView, StatusBar, Image, Pressable, ActivityIndicator } from 'react-native';

type Props = StaticScreenProps<{
    name: string;
}>;

export default function MoreArticlesScreen() {
    return (
        <View>
            <Text>More Articles</Text>
        </View>
    );
}