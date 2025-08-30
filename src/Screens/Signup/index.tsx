import React from "react";
import {
  Image,
  View,
  Text,
  TextInput,
  Pressable,
  StatusBar,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import logo from "../../../assets/images/logo.png";
import Checkbox from "../../components/ui/Checkbox";
import styles from "./styles";
import { useMutation } from "@tanstack/react-query";
import { RegisterService } from "../../api/services/auth.service";
// import { register } from "../../api/services/auth.service";

// Validation schema using Zod
const signupSchema = z
  .object({
    full_name: z.string().min(2, "Full name is required"),
    phone_number: z.string(),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirm_password: z.string(),
    role: z.string().optional(),
    terms_accepted: z.literal(true, {
      errorMap: () => ({ message: "You must accept the terms and conditions" }),
    }),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  });

export type SignupFormData = z.infer<typeof signupSchema>;

export default function Signup({ navigation, route }) {
  const { role } = route.params || {};

  const signupMutation = useMutation({
    // mutationFn: (data: SignupFormData) => register(data),
    mutationFn: (data: SignupFormData) => RegisterService.register(data),
    // onError: (error: any) => {
    //   const errorMessage = error.response?.data?.message || error.message || "Registration failed. Please try again.";

    //   Alert.alert()
    // }
    onSuccess: (data) => {
      const userEmail = data?.data?.user?.email;
      if (userEmail) {
        alert("Signup successful! Please verify your email now.");
        navigation.navigate("Verification", { email: userEmail });
      } else {
        console.warn(
          "Signup success, but email not found in response for navigation."
        );
        alert(
          "Signup successful! Proceeding without email verification navigation."
        );
        navigation.navigate("Login");
      }
    },
    onError: (error: any) => {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Registration failed. Please try again.";

      console.error("Signup Error:", error);
      alert(`Signup failed: ${errorMessage || "Please try again."}`);

      console.log("Full error object:", JSON.stringify(error, null, 2));
    },
  });

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      full_name: "",
      phone_number: "",
      email: "",
      password: "",
      confirm_password: "",
      role: role || "patient",
    },
  });

  const handleSignup = async (data: SignupFormData) => {
    signupMutation.mutate(data);
  };

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <SafeAreaView style={styles.container}>
        <View style={styles.contentWrapper}>
          <Image source={logo} style={styles.logo} />

          <Text style={styles.welcomeText}>
            Join us on this amazing journey{"\n"} to seamless healthcare.
          </Text>

          <Text style={styles.headerTxt}>Sign up</Text>

          <View style={styles.inputGroup}>
            <View style={styles.inputContainer}>
              <Controller
                control={control}
                name="full_name"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    placeholder="Full Name"
                    style={styles.input}
                    value={value}
                    onChangeText={onChange}
                    keyboardType="default"
                  />
                )}
              />
              {errors.full_name && (
                <Text style={styles.error}>{errors.full_name.message}</Text>
              )}
            </View>
            <View style={styles.inputContainer}>
              <Controller
                control={control}
                name="phone_number"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    placeholder="phone_number"
                    keyboardType="numeric"
                    style={styles.input}
                    value={value || ""}
                    onChangeText={onChange}
                  />
                )}
              />
              {errors.phone_number && (
                <Text style={styles.error}>{errors.phone_number.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    placeholder="Email"
                    style={styles.input}
                    value={value || ""}
                    onChangeText={onChange}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                )}
              />
              {errors.email && (
                <Text style={styles.error}>{errors.email.message}</Text>
              )}
            </View>
            <View style={styles.inputContainer}>
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    placeholder="Create Password"
                    style={styles.input}
                    secureTextEntry
                    value={value || ""}
                    onChangeText={onChange}
                  />
                )}
              />
              {errors.password && (
                <Text style={styles.error}>{errors.password.message}</Text>
              )}
            </View>
            <View style={styles.inputContainer}>
              <Controller
                control={control}
                name="confirm_password"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    placeholder="Confirm Password"
                    style={styles.input}
                    secureTextEntry
                    value={value}
                    onChangeText={onChange}
                  />
                )}
              />
              {errors.confirm_password && (
                <Text style={styles.error}>
                  {errors.confirm_password.message}
                </Text>
              )}
            </View>
            <View style={styles.inputContainer}>
              <Controller
                control={control}
                name="terms_accepted"
                render={({ field: { onChange, value } }) => (
                  <View>
                    <Checkbox
                      label="I agree to the Terms and Conditions"
                      onValueChange={onChange}
                      checked={value}
                    />
                    {errors.terms_accepted && (
                      <Text style={styles.error}>
                        {errors.terms_accepted.message}
                      </Text>
                    )}
                  </View>
                )}
              />
            </View>
          </View>

          <Pressable
            style={styles.buttonContainer}
            onPress={handleSubmit(handleSignup)}
            disabled={!isValid || signupMutation.isPending}
          >
            <Text style={styles.button}>
              {signupMutation.isPending ? "Signing up..." : "Sign up"}
            </Text>
          </Pressable>

          {/* <Pressable
            style={[
              styles.buttonContainer,
              signupMutation.isPending && styles.disabled,
            ]}
            disabled={signupMutation.isPending}
          >
            {signupMutation.isPending ? (
              <ActivityIndicator />
            ) : (
              <Text>Signup</Text>
            )}
          </Pressable> */}

          <Text style={styles.lowerTxt}>
            Do you have an account? You should{" "}
            <Text
              onPress={() => navigation.navigate("Login")}
              style={styles.lowerLink}
            >
              Log in{" "}
            </Text>
            .
          </Text>
        </View>
      </SafeAreaView>
    </>
  );
}
