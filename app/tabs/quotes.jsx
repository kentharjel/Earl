import { useEffect, useState } from "react";
import {
    Alert,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";
import Header from "../../components/Header";
import { useQuotes } from "../../hooks/useQuotes";

export default function QuotesScreen() {
  const { user, getQuotes, deleteQuote, editQuote, addFavorite } = useQuotes();
  const [quotes, setQuotes] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredQuotes, setFilteredQuotes] = useState([]);

  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [editedText, setEditedText] = useState("");
  const [isOwnQuote, setIsOwnQuote] = useState(false);

  useEffect(() => {
    const fetchQuotes = async () => {
      const result = await getQuotes();
      if (result.success) {
        setQuotes(result.quotes);
        setFilteredQuotes(result.quotes);
      }
    };
    fetchQuotes();
  }, []);

  useEffect(() => {
    const filtered = quotes.filter(q =>
      q.createdBy.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredQuotes(filtered);
  }, [search, quotes]);

  const handleLongPress = (quote) => {
    if (!user) return;

    setSelectedQuote(quote);
    if (user.email === quote.createdBy) {
      // User's own quote
      setEditedText(quote.text);
      setIsOwnQuote(true);
    } else {
      // Someone else's quote
      setIsOwnQuote(false);
    }
    setModalVisible(true);
  };

  const handleDelete = async () => {
    if (!selectedQuote) return;
    const result = await deleteQuote(selectedQuote.id);
    if (result.success) {
      setQuotes(prev => prev.filter(q => q.id !== selectedQuote.id));
      setModalVisible(false);
      Alert.alert("Deleted", "Quote deleted successfully!");
    } else {
      Alert.alert("Error", result.error);
    }
  };

  const handleEdit = async () => {
    if (!selectedQuote) return;
    const result = await editQuote(selectedQuote.id, editedText);
    if (result.success) {
      setQuotes(prev =>
        prev.map(q => (q.id === selectedQuote.id ? { ...q, text: editedText } : q))
      );
      setModalVisible(false);
      Alert.alert("Updated", "Quote updated successfully!");
    } else {
      Alert.alert("Error", result.error);
    }
  };

  const handleAddFavorite = async () => {
    if (!selectedQuote) return;
    const result = await addFavorite(selectedQuote.id);
    if (result.success) {
      setModalVisible(false);
      Alert.alert("Added", "Quote added to favorites!");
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
      <Header title="Quotes" />
      <TextInput
        style={styles.searchInput}
        placeholder="Search by creator..."
        placeholderTextColor="#999"
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={filteredQuotes}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 20 }}
      />

      {/* Modal */}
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
          {isOwnQuote ? (
            <>
              <Text style={styles.modalTitle}>Edit Quote</Text>
              <TextInput
                style={styles.modalInput}
                value={editedText}
                onChangeText={setEditedText}
                multiline
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity style={styles.saveButton} onPress={handleEdit}>
                  <Text style={styles.modalButtonText}>Save</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                  <Text style={styles.modalButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.modalTitle}>Add to Favorites?</Text>
              <TouchableOpacity style={styles.saveButton} onPress={handleAddFavorite}>
                <Text style={styles.modalButtonText}>Add to Favorites</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6" },
  searchInput: {
    backgroundColor: "#fff",
    margin: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 2,
  },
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
  modalInput: {
    backgroundColor: "#f3f4f6",
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    minHeight: 60,
    marginBottom: 15,
  },
  modalButtons: { flexDirection: "row", justifyContent: "space-between" },
  saveButton: {
    backgroundColor: "#4f46e5",
    padding: 12,
    borderRadius: 10,
    flex: 1,
    marginRight: 10,
    alignItems: "center",
  },
  deleteButton: {
    backgroundColor: "#ef4444",
    padding: 12,
    borderRadius: 10,
    flex: 1,
    alignItems: "center",
  },
  modalButtonText: { color: "#fff", fontWeight: "bold" },
});
