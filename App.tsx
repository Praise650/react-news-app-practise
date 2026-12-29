import { createStaticNavigation, type StaticParamList } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/app/home';
import ProfileScreen from './src/app/profile';
import UsersScreen from './src/app/users/sample';
import MoreArticlesScreen from './src/app/home/more_articles';
import ArticleDetailsScreen from './src/app/article_details';

const RootStack = createNativeStackNavigator({
  initialRouteName: "Home",
  screens: {
    Home: {
      screen: HomeScreen,
      // options: { title: 'Welcome' },
    },
    MoreArticles: {
      screen: MoreArticlesScreen,
    },
    ArticleDetails: {
      screen: ArticleDetailsScreen,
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