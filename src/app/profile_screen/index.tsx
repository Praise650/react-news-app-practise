import {Text} from 'react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

export default function ProfileScreen({route}: any) {
  return <Text>This is {route.params.name}'s profile</Text>;
}