
import { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import MenuCard from '../components/MenuCard';

const menuItems = [
  { id: '1', name: 'Chicken Burger', price: 180, details: 'Juicy chicken patty' },
  { id: '2', name: 'Zinger Burger', price: 220, details: 'Crispy zinger with sauce' },
  { id: '3', name: 'French Fries', price: 100 },
  { id: '4', name: 'Club Sandwich', price: 200, details: 'Fresh vegetable sandwich' },
  { id: '5', name: 'Cold Coffee', price: 120 },
];

export default function Index() {
  const [order, setOrder] = useState<typeof menuItems>([]);

  const handleAddToOrder = (item: typeof menuItems[number]) => {
    setOrder([...order, item]);
  };

  const handleClearOrder = () => {
    setOrder([]);
  };

  const total = order.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Bites Cafe</Text>
      <Text style={styles.count}>
        {menuItems.length} items on the menu
      </Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddToOrder(item)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No items found</Text>
        }
      />

      <View style={styles.orderSection}>
        <Text style={styles.orderTitle}>Your Order</Text>

        {order.map((item, index) => (
          <View style={styles.orderRow} key={index}>
            <Text style={styles.orderText}>{item.name}</Text>
            <Text style={styles.orderText}>Rs. {item.price}</Text>
          </View>
        ))}

        <View style={styles.summary}>
          <Text style={styles.summaryText}>Items: {order.length}</Text>
          <Text style={styles.summaryText}>Total: Rs. {total}</Text>
        </View>

        <TouchableOpacity
          style={styles.clearButton}
          onPress={handleClearOrder}
        >
          <Text style={styles.buttonText}>Clear Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5EFE5',
    padding: 12,
    paddingTop: 35,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#493421',
    marginBottom: 4,
  },
  count: {
    fontSize: 13,
    color: '#765333',
    marginBottom: 8,
  },
  empty: {
    textAlign: 'center',
    marginTop: 20,
  },
  orderSection: {
    backgroundColor: '#FFFFFF',
    padding: 9,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2D5C4',
    marginTop: 5,
  },
  orderTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#493421',
    marginBottom: 4,
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 3,
  },
  orderText: {
    fontSize: 11,
    color: '#493421',
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderColor: '#E2D5C4',
    paddingTop: 5,
    marginTop: 4,
  },
  summaryText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#493421',
  },
  clearButton: {
    backgroundColor: '#493421',
    padding: 6,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
});
