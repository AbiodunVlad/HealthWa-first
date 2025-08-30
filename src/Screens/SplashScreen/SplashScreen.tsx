import React, { useEffect, useState } from "react";
import { Image, View, StyleSheet, Text } from "react-native";
// import logo from "../../../assets/images/logo.png";
import styles from "./styles";

type SplashScreenProps = {
  navigation?: any;
};

export default function SplashScreen({ navigation }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("LetGetStarted");
    }, 7000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image
        source={require("../../../assets/images/logo.png")}
        style={styles.logo}
      />
    </View>
  );
}
