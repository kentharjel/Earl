import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import Header from "../../components/Header";
import { useQuotes } from "../../hooks/useQuotes";

export default function CreateScreen() {
  const [quote, setQuote] = useState("");
  const { createQuote } = useQuotes();

  const handleCreate = async () => {
    if (quote.trim() === "") return Alert.alert("Error", "Please enter a quote");

    try {
      const result = await createQuote(quote);
      if (result.success) {
        Alert.alert("Success", "Quote created successfully!");
        setQuote("");
      } else {
        Alert.alert("Error", result.error || "Failed to create quote");
      }
    } catch (err) {
      Alert.alert("Error", err.message || "Something went wrong");
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Create Quote" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.content}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <TextInput
            style={styles.input}
            placeholder="Write your thoughts here..."
            placeholderTextColor="#999"
            multiline
            value={quote}
            onChangeText={setQuote}
          />
          <TouchableOpacity style={styles.button} onPress={handleCreate}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fef9f3", // paper-like background
  },
  content: {
    flex: 1,
    padding: 20,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  input: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    minHeight: 200,
    textAlignVertical: "top", // ensures cursor starts at top
    fontSize: 18,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 2,
  },
  button: {
    backgroundColor: "#4f46e5",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
    shadowColor: "#4f46e5",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
