import { Text } from 'react-native';
import type { StaticScreenProps } from '@react-navigation/native';

type Props = StaticScreenProps<{
  name: string;
}>;

export default function ProfileScreen({ route }: Props) {
  return <Text>This is {route.params.name}'s profile</Text>;
}