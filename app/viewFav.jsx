import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    Alert,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";
import Header from "../components/Header";
import { useQuotes } from "../hooks/useQuotes";

export default function ViewFavScreen() {
  const { user, getFavorites, removeFavorite } = useQuotes(); // add removeFavorite in context
  const [favorites, setFavorites] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchFavorites = async () => {
      if (!user) return;
      const result = await getFavorites(user.email);
      if (result.success) setFavorites(result.favorites);
    };
    fetchFavorites();
  }, [user]);

  const handleLongPress = (quote) => {
    setSelectedQuote(quote);
    setModalVisible(true);
  };

  const handleRemoveFavorite = async () => {
    if (!selectedQuote) return;
    const result = await removeFavorite(user.email, selectedQuote.id);
    if (result.success) {
      setFavorites(prev => prev.filter(q => q.id !== selectedQuote.id));
      setModalVisible(false);
      Alert.alert("Removed", "Quote removed from favorites!");
    } else {
      Alert.alert("Error", result.error);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableWithoutFeedback onLongPress={() => handleLongPress(item)}>
      <View style={styles.quoteCard}>
        <Text style={styles.quoteText}>{item.text}</Text>
        <View style={styles.creatorContainer}>
          <Text style={styles.creatorLabel}>Created by:</Text>
          <Text style={styles.creatorName}>{item.createdBy}</Text>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Favorites"
        leftIcon="arrow-back-outline"
        onLeftPress={() => router.replace("/tabs/profile")}
      />
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 20 }}
      />

      {/* Remove Favorite Modal */}
      <Modal
        animationType="slide"
        transparent
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
          <View style={styles.modalOverlay} />
        </TouchableWithoutFeedback>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Remove from Favorites?</Text>
          <Text style={styles.modalQuoteText}>{selectedQuote?.text}</Text>
          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.removeButton}
              onPress={handleRemoveFavorite}
            >
              <Text style={styles.modalButtonText}>Remove</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6" },
  quoteCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 2,
  },
  quoteText: { fontSize: 16, color: "#111827", marginBottom: 10 },
  creatorContainer: { flexDirection: "row", alignItems: "center" },
  creatorLabel: { fontSize: 14, color: "#6b7280", marginRight: 5 },
  creatorName: { fontSize: 14, fontWeight: "bold", color: "#4f46e5" },

  modalOverlay: {
    flex: 1,
    backgroundColor: "#00000055",
  },
  modalContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  modalQuoteText: { fontSize: 16, color: "#111827", marginBottom: 15 },
  modalButtons: { flexDirection: "row", justifyContent: "space-between" },
  cancelButton: {
    backgroundColor: "#6b7280",
    padding: 12,
    borderRadius: 10,
    flex: 1,
    marginRight: 10,
    alignItems: "center",
  },
  removeButton: {
    backgroundColor: "#ef4444",
    padding: 12,
    borderRadius: 10,
    flex: 1,
    alignItems: "center",
  },
  modalButtonText: { color: "#fff", fontWeight: "bold" },
});
