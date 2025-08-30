import React from "react";
import { StatusBar, StyleSheet } from "react-native";
// import SplashScreen from "./src/SplashScreen/SplashScreen";
import SplashScreen from "./src/Screens/SplashScreen/SplashScreen";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ToastManager from "toastify-react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import FontProvider from "./src/providers/FontProvider";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebaseConfig";
import Navigation from "./src/navigation";
import Calling from "./src/Screens/Calling/Calling";

const queryClient = new QueryClient();

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <SafeAreaProvider>
      {/* <Calling /> */}
      <QueryClientProvider client={queryClient}>
        <FontProvider>
          <StatusBar barStyle="dark-content" backgroundColor="white" />
          <Navigation />
          <ToastManager />
        </FontProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
