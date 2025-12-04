import React, { useContext, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";
import { PieChart } from "react-native-chart-kit";
import { StudyContext } from "../App";

const screenWidth = Dimensions.get("window").width;

export default function StatsScreen() {
  const { sessions } = useContext(StudyContext);

  const pieData = useMemo(() => {
    if (sessions.length === 0) return [];

    const bySubject = {};
    sessions.forEach((s) => {
      const key = s.subject || "Unknown";
      bySubject[key] = (bySubject[key] || 0) + s.minutes;
    });

    const colors = [
      "#4F46E5",
      "#22C55E",
      "#F97316",
      "#A855F7",
      "#06B6D4",
      "#F43F5E",
    ];

    return Object.entries(bySubject).map(([subject, minutes], idx) => ({
      name: subject,
      population: minutes,
      color: colors[idx % colors.length],
      legendFontColor: "#111827",
      legendFontSize: 13,
    }));
  }, [sessions]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Study Stats</Text>

      {pieData.length === 0 ? (
        <Text style={styles.empty}>
          Add some study sessions to see the chart.
        </Text>
      ) : (
        <PieChart
          data={pieData}
          width={screenWidth - 32}
          height={230}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="16"
          absolute={true}
          chartConfig={{
            color: () => "#000",
            labelColor: () => "#000",
          }}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 16 },
  empty: { marginTop: 16, textAlign: "center", color: "#6B7280" },
});
