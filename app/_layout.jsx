import { Stack } from "expo-router";
import QuotesProvider from "../contexts/quotesContext";

export default function RootLayout() {
  return (
    <QuotesProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }}/>
        <Stack.Screen name="signup" options={{ headerShown: false }}/>
        <Stack.Screen name="tabs" options={{ headerShown: false }}/>
        <Stack.Screen name="viewFav" options={{ headerShown: false }}/>
      </Stack>
    </QuotesProvider>
  )
}
