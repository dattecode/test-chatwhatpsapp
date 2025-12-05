import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { screens } from "../../utils";
import { ChatNavigation, GroupNavigation, SettingNavigation } from "../stacks";
import { styles } from "./buttonTabNavigation.styles";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faComment, faUsers, faGear } from "@fortawesome/free-solid-svg-icons";

const Tab = createBottomTabNavigator();

const tabsIcons = {
  [screens.tab.chats.root]: faComment,
  [screens.tab.groups.root]: faUsers,
  [screens.tab.settings.root]: faGear,
};

export const ButtonTabNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarStyle: styles.tabBarstyles,
        headerShown: false,
        tabBarInactiveTintColor: "#A1E3F9",
        tabBarActiveTintColor: "#3674B5",
        tabBarIcon: ({ color, size }) => screenIcon(route, color, size),
      })}
    >
      <Tab.Screen name={screens.tab.chats.root} component={ChatNavigation} />
      <Tab.Screen name={screens.tab.groups.root} component={GroupNavigation} />
      <Tab.Screen
        name={screens.tab.settings.root}
        component={SettingNavigation}
      />
    </Tab.Navigator>
  );
};

const screenIcon = (route, color, size) => {
  return (
    <FontAwesomeIcon icon={tabsIcons[route.name]} color={color} size={size} />
  );
};
