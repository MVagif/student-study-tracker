import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { StudyContext } from "../App";

export default function SessionsScreen({ onAddSessionPress }) {
  const { sessions, deleteSession } = useContext(StudyContext);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.subject}>{item.subject}</Text>
        <Text style={styles.minutes}>{item.minutes} min</Text>
      </View>

      <View style={styles.cardFooter}>
        <Text style={styles.date}>{item.date}</Text>
        <Text style={styles.mood}>{item.mood}</Text>
      </View>

      {item.notes ? <Text style={styles.notes}>{item.notes}</Text> : null}

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteSession(item.id)}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addButton} onPress={onAddSessionPress}>
        <Text style={styles.addText}>+ Add Study Session</Text>
      </TouchableOpacity>

      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.empty}>No study sessions yet.</Text>
        }
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  addButton: {
    backgroundColor: "#4F46E5",
    margin: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  addText: {
    textAlign: "center",
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
  subject: { fontSize: 18, fontWeight: "600" },
  minutes: { fontSize: 16, color: "#4F46E5", fontWeight: "600" },
  date: { color: "gray", fontSize: 12 },
  mood: { fontSize: 14 },
  notes: { marginTop: 4, color: "#4B5563" },
  deleteButton: { marginTop: 6, alignSelf: "flex-end" },
  deleteText: { color: "red", fontSize: 12, fontWeight: "600" },
  empty: {
    textAlign: "center",
    marginTop: 24,
    color: "#6B7280",
  },
});
