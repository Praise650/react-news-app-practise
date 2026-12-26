import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/app/home_screen';
import ProfileScreen from './src/app/profile_screen';
import UsersScreen from './src/app/home_screen/see_all';

type RootStackParamList = {
  Home: undefined;
  Users: undefined;
  Profile: {
    name: string;
  };
};

const RootStack = createNativeStackNavigator({
  initialRouteName: "Home",
  screens: {
    Home: {
      screen: HomeScreen,
      options: { title: 'Welcome' },
    },
    Users: {
      screen: UsersScreen,
    },
    Profile: {
      screen: ProfileScreen,
    },
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}