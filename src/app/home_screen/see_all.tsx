import { View, Text, ScrollView, FlatList } from "react-native";
import type { StaticScreenProps } from '@react-navigation/native';
import { User } from "../../types";

type Props = StaticScreenProps<{
  userList: User[]
}>;

export default function UsersScreen({route}: Props) {
    const userList = route.params.userList;

    return (
        <View>
            <Text>All Users</Text>
            <ScrollView>
                {userList.map(user => (
                    <View key={user.id}>
                        <Text>{user.name}</Text>
                    </View>
                ))}
            </ScrollView>

             <FlatList
        data={userList}
        // keyExtractor={(user) => user.id}
        renderItem={({ item }) => <Text>{item.name}</Text>}
        ListEmptyComponent={<Text>No users found</Text>}
      />
        </View>
    );
}
