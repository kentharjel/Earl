// components/Header.js
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Header({ title, leftIcon, onLeftPress, rightIcon, onRightPress }) {
  return (
    <View style={styles.container}>
      {leftIcon && (
        <TouchableOpacity style={styles.leftButton} onPress={onLeftPress}>
          <Ionicons name={leftIcon} size={28} color="#fff" />
        </TouchableOpacity>
      )}
      <Text style={styles.title}>{title}</Text>
      {rightIcon && (
        <TouchableOpacity style={styles.rightButton} onPress={onRightPress}>
          <Ionicons name={rightIcon} size={28} color="#fff" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 80,
    backgroundColor: "#4f46e5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingTop: 40,
    position: "relative",
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  leftButton: {
    position: "absolute",
    left: 20,
    paddingVertical: 5,
    paddingTop: 40,
    paddingBottom: 10
  },
  rightButton: {
    position: "absolute",
    right: 20,
    paddingVertical: 5,
    paddingTop: 40,
    paddingBottom: 10
  },
});
