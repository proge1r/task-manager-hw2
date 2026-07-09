import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface TaskItemProps {
  id: string;
  title: string;
  onDelete: (id: string) => void;
}

export function TaskItem({ id, title, onDelete }: TaskItemProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{title ?? ''}</Text>
      <TouchableOpacity style={styles.deleteButton} onPress={() => onDelete?.(id)}>
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  text: {
    fontSize: 16,
    color: '#333333',
    flex: 1,
    marginRight: 10,
  },
  deleteButton: {
    backgroundColor: '#ff3b30',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});