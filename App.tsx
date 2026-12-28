import { createStaticNavigation, type StaticParamList } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/app/home_screen';
import ProfileScreen from './src/app/profile_screen';
import UsersScreen from './src/app/home_screen/see_all';

const RootStack = createNativeStackNavigator({
  initialRouteName: "Home",
  screens: {
    Home: {
      screen: HomeScreen,
      // options: { title: 'Welcome' },
    },
    Users: {
      screen: UsersScreen,
    },
    Profile: {
      screen: ProfileScreen,
    },
  },
});

// Derived from the navigator, so adding a screen above updates the types.
type RootStackParamList = StaticParamList<typeof RootStack>;

// Makes useNavigation() type-safe in every component.
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}