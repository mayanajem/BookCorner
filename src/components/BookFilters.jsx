import { Pressable, StyleSheet, Text, View } from "react-native";

const filters = ["All", "Reading", "Finished", "Want to read"];

export default function BookFilters({ onChange, selected }) {
  return (
    <View style={styles.filters}>
      {filters.map((filter) => {
        const isSelected = selected === filter;
        return (
          <Pressable
            key={filter}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            onPress={() => onChange(filter)}
            style={[styles.button, isSelected && styles.selected]}
          >
            <Text style={[styles.label, isSelected && styles.selectedLabel]}>{filter}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  filters: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  button: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: "#E3E9DF" },
  selected: { backgroundColor: "#29483E" },
  label: { color: "#29483E", fontWeight: "600" },
  selectedLabel: { color: "#FFFFFF" },
});
