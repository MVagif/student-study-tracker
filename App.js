import React, { createContext, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import SessionsScreen from "./screens/SessionsScreen";
import AddSessionScreen from "./screens/AddSessionScreen";
import StatsScreen from "./screens/StatsScreen";

// Shared context for sessions data
export const StudyContext = createContext();

export default function App() {
  const [sessions, setSessions] = useState([]);
  const [activeScreen, setActiveScreen] = useState("sessions"); // 'sessions' | 'add' | 'stats'

  const addSession = (session) => {
    setSessions((prev) => [
      { id: Date.now().toString(), ...session },
      ...prev,
    ]);
  };

  const deleteSession = (id) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  const renderScreen = () => {
    if (activeScreen === "add") {
      return (
        <AddSessionScreen
          onDone={() => setActiveScreen("sessions")}
        />
      );
    }
    if (activeScreen === "stats") {
      return <StatsScreen />;
    }
    // default: sessions
    return (
      <SessionsScreen
        onAddSessionPress={() => setActiveScreen("add")}
      />
    );
  };

  return (
    <StudyContext.Provider value={{ sessions, addSession, deleteSession }}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Study Tracker</Text>
        </View>

        <View style={styles.content}>{renderScreen()}</View>

        {/* Simple bottom tab bar */}
        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeScreen === "sessions" && styles.tabButtonActive,
            ]}
            onPress={() => setActiveScreen("sessions")}
          >
            <Text
              style={[
                styles.tabText,
                activeScreen === "sessions" && styles.tabTextActive,
              ]}
            >
              Sessions
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabButton,
              activeScreen === "stats" && styles.tabButtonActive,
            ]}
            onPress={() => setActiveScreen("stats")}
          >
            <Text
              style={[
                styles.tabText,
                activeScreen === "stats" && styles.tabTextActive,
              ]}
            >
              Stats
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </StudyContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EEF2FF" },
  header: {
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#CBD5F5",
    backgroundColor: "white",
  },
  headerTitle: { fontSize: 20, fontWeight: "700" },
  content: { flex: 1 },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "white",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#CBD5F5",
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
  },
  tabButtonActive: {
    borderTopWidth: 2,
    borderTopColor: "#4F46E5",
  },
  tabText: {
    color: "#6B7280",
    fontWeight: "500",
  },
  tabTextActive: {
    color: "#4F46E5",
    fontWeight: "700",
  },
});
