import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Header from "../../components/Header";
import { useQuotes } from "../../hooks/useQuotes";

export default function ProfileScreen() {
  const { name, email, signOut } = useQuotes();
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          signOut();
          router.replace("/");
        },
      },
    ]);
  };

  const menuItems = [
    {
      id: "1",
      title: "Favorites",
      icon: "heart-outline",
      onPress: () => router.push("../viewFav"),
    },
    {
      id: "2",
      title: "Settings",
      icon: "settings-outline",
      onPress: () => Alert.alert("Coming Soon!", "Settings will be added later."),
    },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.menuItem} onPress={item.onPress}>
      <Ionicons name={item.icon} size={24} color="#4f46e5" />
      <Text style={styles.menuText}>{item.title}</Text>
      <Ionicons name="chevron-forward-outline" size={20} color="#6b7280" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header title="Profile" rightIcon="log-out-outline" onRightPress={handleLogout} />

      <View style={styles.profileRow}>
        <Ionicons name="person-circle-outline" size={140} color="#4f46e5" />
        <View style={styles.info}>
          <Text style={styles.name}>{name || "Guest"}</Text>
          <Text style={styles.email}>@{email || "Guest Email"}</Text>
        </View>
      </View>

      <FlatList
        data={menuItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={styles.menuList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6" },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 40,
    paddingHorizontal: 20,
  },
  info: { marginLeft: 20 },
  name: { fontSize: 22, fontWeight: "bold", color: "#111827" },
  email: { fontSize: 16, color: "#6b7280", marginTop: 4 },
  menuList: { marginTop: 40 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 2,
  },
  menuText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
    color: "#111827",
    fontWeight: "500",
  },
});
