import { useController } from "react-hook-form";
import { View, TextInput } from "react-native";
import { StyleSheet } from "react-native";

export const InputSearch = ({ name, control, text, onChange }) => {
  const { field } = useController({
    control,
    name,
    defaultValue: "",
  });

  const handleChangeText = (value) => {
    field.onChange(value);
    onChange(value);
  };

  return (
    <View style={styles.inputContainer}>
      <TextInput
        value={field.value}
        onChangeText={handleChangeText}
        onBlur={field.onBlur}
        placeholder={text}
        style={styles.input}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
  },
  input: {
    height: 40,
    marginHorizontal: 5,
    borderWidth: 1,
    padding: 10,
    borderColor: "#3674B5",
    borderRadius: 5,
  },
});
