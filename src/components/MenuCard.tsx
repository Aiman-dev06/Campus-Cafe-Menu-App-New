
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type MenuCardProps = {
  name: string;
  price: number;
  details?: string;
  onPress: () => void;
};

export default function MenuCard({ name, price, details, onPress }: MenuCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>{details || 'No details yet'}</Text>

      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>Add to Order +</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 7,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#E2D5C4',
    marginBottom: 5,
  },
  name: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#493421',
  },
  price: {
    fontSize: 11,
    color: '#765333',
    marginTop: 2,
  },
  details: {
    fontSize: 10,
    color: '#765333',
    marginTop: 2,
    marginBottom: 4,
  },
  button: {
    backgroundColor: '#765333',
    padding: 5,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
