import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./Search.styles";
import { InputSearch } from "../../../hooks/InputSearch";
import { useForm } from "react-hook-form";

export const Search = ({ data, setSearch }) => {
  const { control } = useForm();

  const hadleSubmitSearch = (searchData) => {
    const result = data.filter((item) =>
      item.email?.includes(searchData.toLowerCase())
    );
    setSearch(result);
    
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ingrese Email Del Usuario</Text>
      <View style={styles.inputContainer}>
        <InputSearch
          name="search"
          control={control}
          text="Buscar Usuario"
          onChange={hadleSubmitSearch}
        />
      </View>
    </View>
  );
};
