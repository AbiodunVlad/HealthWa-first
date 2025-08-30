import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "../Screens/Login";
import Signup from "../Screens/Signup";
import Verification from "../Screens/Verification";
import LetGetStarted from "../Screens/GetStarted";
import ResetPassword from "../Screens/ResetPassword";
import SetupProfile from "../Screens/SetupProfile";

const Auth = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="LetGetStarted" component={LetGetStarted} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen name="Verification" component={Verification} />
      <Stack.Screen name="ForgotPassword" component={ResetPassword} />
      <Stack.Screen name="SetupProfile" component={SetupProfile} />
    </Stack.Navigator>
  );
};

export default Auth;
