import { StyleSheet, Text, TextInput, View } from "react-native";

export default function BookField({ label, ...inputProps }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput accessibilityLabel={label} style={styles.input} {...inputProps} />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 5 },
  label: { color: "#252A26", fontWeight: "600" },
  input: { color: "#252A26", backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#DDDCD1", borderRadius: 10, padding: 12, fontSize: 16 },
});
