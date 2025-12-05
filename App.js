import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { HandlerNavigation } from "./src/navigations/index";
import { AuthProvider } from "./src/contexts";

export default function App() {
  return (
    <NavigationContainer>
      <SafeAreaView flex={1}>
        <AuthProvider>
          <HandlerNavigation />
        </AuthProvider>
      </SafeAreaView>
    </NavigationContainer>
  );
}
