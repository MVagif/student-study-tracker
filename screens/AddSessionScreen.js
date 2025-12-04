import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import { StudyContext } from "../App";

export default function AddSessionScreen({ onDone }) {
  const { addSession } = useContext(StudyContext);

  const [subject, setSubject] = useState("");
  const [minutes, setMinutes] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [mood, setMood] = useState("");
  const [notes, setNotes] = useState("");

  const save = () => {
    if (!subject.trim() || !minutes.trim()) {
      Alert.alert("Missing Info", "Subject and minutes are required.");
      return;
    }

    const mins = parseInt(minutes, 10);
    if (isNaN(mins) || mins <= 0) {
      Alert.alert("Invalid Minutes", "Minutes must be a positive number.");
      return;
    }

    addSession({
      subject: subject.trim(),
      minutes: mins,
      date: date.trim(),
      mood: mood.trim(),
      notes: notes.trim(),
    });

    onDone();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Subject / Class</Text>
      <TextInput
        style={styles.input}
        value={subject}
        onChangeText={setSubject}
        placeholder="Calculus, Networking, BAIS..."
      />

      <Text style={styles.label}>Minutes</Text>
      <TextInput
        style={styles.input}
        value={minutes}
        onChangeText={setMinutes}
        keyboardType="numeric"
        placeholder="45"
      />

      <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
      <TextInput style={styles.input} value={date} onChangeText={setDate} />

      <Text style={styles.label}>Mood (optional)</Text>
      <TextInput
        style={styles.input}
        value={mood}
        onChangeText={setMood}
        placeholder="😐 🙂 😫"
      />

      <Text style={styles.label}>Notes (optional)</Text>
      <TextInput
        style={[styles.input, styles.notesInput]}
        value={notes}
        onChangeText={setNotes}
        multiline={true}
        placeholder="What did you work on?"
      />

      <TouchableOpacity style={styles.saveButton} onPress={save}>
        <Text style={styles.saveText}>Save Session</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  label: { fontWeight: "600", marginTop: 12, marginBottom: 4 },
  input: {
    backgroundColor: "white",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  notesInput: {
    height: 100,
    textAlignVertical: "top",
  },
  saveButton: {
    backgroundColor: "#22C55E",
    marginTop: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  saveText: {
    textAlign: "center",
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});
