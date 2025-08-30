import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ChangePassword from "../../Screens/ChangePassword";
import DataProtection from "../../Screens/DataProtection";
import FAQ from "../../Screens/FAQ";
import Home from "../../Screens/Home";
import PrivacyPolicy from "../../Screens/PrivacyPolicy";
import Settings from "../../Screens/Settings";
import Notification from "../../Screens/Notification";

const HomeStack = createNativeStackNavigator();

const HomeStackScreen = () => {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <HomeStack.Screen name="Home" component={Home} />
      <HomeStack.Screen name="Settings" component={Settings} />
      <HomeStack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <HomeStack.Screen name="Faq" component={FAQ} />
      <HomeStack.Screen name="DataProtection" component={DataProtection} />
      <HomeStack.Screen name="ChangePassword" component={ChangePassword} />
      <HomeStack.Screen name="Notification" component={Notification} />
    </HomeStack.Navigator>
  );
};

export default HomeStackScreen;
