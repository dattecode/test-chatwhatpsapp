import { View, TextInput, Text } from "react-native";
import React from "react";
import { useController } from "react-hook-form";
import { StyleSheet } from "react-native";

export const Input = ({ name, control, text, min = 5, max = 30 }) => {

  const { field, fieldState } = useController({
    control,
    name,
    defaultValue: "",
    rules: {
      minLength: {
        value: min,
        message: `Minimo ${min} caracteres`,
      }
    },
  });

  
  return (
    <View>
      <TextInput
        value={field.value}
        onChangeText={(value) => field.onChange(value.toLowerCase())}
        onBlur={field.onBlur}
        placeholder={text}
        style={
          fieldState.error ? [styles.input, styles.inputError] : styles.input
        }
        secureTextEntry={name === "password"}
        maxLength={max}
      />

      {fieldState.error && (
        <Text style={styles.error}>{fieldState.error.message}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 4,
    borderWidth: 1,
    padding: 10,
    borderColor: "#3674B5",
    opacity: 0.5,
    borderRadius: 5,
  },
  error: {
    color: "red",
  },
  inputError: {
    borderColor: "#E50046",
    backgroundColor: "#E5004620",
  },
});
