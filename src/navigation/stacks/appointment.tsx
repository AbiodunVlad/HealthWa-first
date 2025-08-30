import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Appointment from "../../Screens/Appointment";
import Calling from "../../Screens/Calling";
import CreateAppointment from "../../Screens/CreateAppointment";
import Patients from "../../Screens/Patients";

const AppointmentStack = createNativeStackNavigator();

const AppointmentStackScreen = () => {
  return (
    <AppointmentStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <AppointmentStack.Screen name="Appointment" component={Appointment} />
      <AppointmentStack.Screen name="Patients" component={Patients} />
      <AppointmentStack.Screen
        name="CreateAppointment"
        component={CreateAppointment}
      />
      <AppointmentStack.Screen name="Call" component={Calling} />
    </AppointmentStack.Navigator>
  );
};

export default AppointmentStackScreen;
