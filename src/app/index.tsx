import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const courseCategories = ['All', 'Starter', 'Main Course', 'Dessert'];

interface MenuItem {
  id: string;
  dishName: string;
  description: string;
  course: string;
  price: string;
}

export default function App() {
  const [dishName, setDishName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState('Starter');
  const [price, setPrice] = useState('');
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilterCourse, setSelectedFilterCourse] = useState('All');

  // Statistics Tab Visibility State
  const [showStats, setShowStats] = useState(false);

  const handleAddDish = () => {
    if (!dishName.trim()) {
      Alert.alert('Validation Error', 'Please enter a dish name.');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Validation Error', 'Please enter a description.');
      return;
    }
    if (!price.trim() || isNaN(Number(price)) || parseFloat(price) <= 0) {
      Alert.alert('Validation Error', 'Please enter a valid price.');
      return;
    }

    const newItem: MenuItem = {
      id: Date.now().toString(),
      dishName: dishName.trim(),
      description: description.trim(),
      course: course,
      price: parseFloat(price).toFixed(2),
    };

    setMenuItems((prev) => [newItem, ...prev]);
    Alert.alert('Success', `"${newItem.dishName}" added successfully!`);
    setDishName('');
    setDescription('');
    setCourse('Starter');
    setPrice('');
  };

  // Fixed Delete Handler using String ID matching
  const handleDeleteDish = (id: string, name: string) => {
    Alert.alert(
      'Confirm Deletion',
      `Are you sure you want to delete "${name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setMenuItems((prev) => prev.filter((item) => String(item.id) !== String(id)));
            Alert.alert('Deleted', `"${name}" removed from menu.`);
          },
        },
      ]
    );
  };

  // Filtered & Searched Menu Items
  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.dishName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse =
      selectedFilterCourse === 'All' || item.course === selectedFilterCourse;
    return matchesSearch && matchesCourse;
  });

  // Statistics calculations
  const totalItems = menuItems.length;
  const averagePrice =
    totalItems > 0
      ? (
          menuItems.reduce((acc, item) => acc + parseFloat(item.price), 0) / totalItems
        ).toFixed(2)
      : '0.00';

  const courseCounts = {
    Starter: menuItems.filter((i) => i.course === 'Starter').length,
    'Main Course': menuItems.filter((i) => i.course === 'Main Course').length,
    Dessert: menuItems.filter((i) => i.course === 'Dessert').length,
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flexOne}
      >
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>{`Chef's Menu Manager`}</Text>
            <Text style={styles.headerSubtitle}>
              Easily manage and view your restaurant menu
            </Text>
          </View>

          {/* Toggle Buttons for Views */}
          <View style={styles.tabToggleRow}>
            <TouchableOpacity
              style={[styles.tabBtn, !showStats && styles.tabBtnActive]}
              onPress={() => setShowStats(false)}
            >
              <Text style={[styles.tabBtnText, !showStats && styles.tabBtnTextActive]}>
                🍽️ Menu & Form
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tabBtn, showStats && styles.tabBtnActive]}
              onPress={() => setShowStats(true)}
            >
              <Text style={[styles.tabBtnText, showStats && styles.tabBtnTextActive]}>
                📊 Menu Statistics ({totalItems})
              </Text>
            </TouchableOpacity>
          </View>

          {!showStats ? (
            <>
              {/* Add New Item Card */}
              <View style={styles.card}>
                <Text style={styles.cardTitle}>Add New Menu Item</Text>

                <Text style={styles.label}>Dish Name </Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Pan-Seared Scallops"
                  value={dishName}
                  onChangeText={setDishName}
                />

                <Text style={styles.label}>Description </Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="e.g. Served with cauliflower puree"
                  value={description}
                  onChangeText={setDescription}
                  multiline
                  numberOfLines={3}
                />

                <Text style={styles.label}>Course Category </Text>
                <View style={styles.pickerBox}>
                  <Picker selectedValue={course} onValueChange={setCourse}>
                    <Picker.Item label="Starter" value="Starter" />
                    <Picker.Item label="Main Course" value="Main Course" />
                    <Picker.Item label="Dessert" value="Dessert" />
                  </Picker>
                </View>

                <Text style={styles.label}>Price (R) </Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 185.00"
                  value={price}
                  onChangeText={setPrice}
                  keyboardType="numeric"
                />

                <TouchableOpacity style={styles.btn} onPress={handleAddDish}>
                  <Text style={styles.btnText}>+ Add Menu Item</Text>
                </TouchableOpacity>
              </View>

              {/* Current Menu Items Card (With Search, Filter & Delete) */}
              <View style={styles.card}>
                <Text style={styles.cardTitle}>Current Menu Items ({filteredItems.length})</Text>

                {/* Search Bar */}
                <TextInput
                  style={[styles.input, { marginBottom: 10 }]}
                  placeholder="Search dish by name..."
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />

                {/* Course Filter Chips */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
                  {courseCategories.map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      style={[
                        styles.filterChip,
                        selectedFilterCourse === cat && styles.filterChipActive,
                      ]}
                      onPress={() => setSelectedFilterCourse(cat)}
                    >
                      <Text
                        style={[
                          styles.filterChipText,
                          selectedFilterCourse === cat && styles.filterChipTextActive,
                        ]}
                      >
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>

                {filteredItems.length === 0 ? (
                  <View style={styles.emptyContainer}>
                    <Text style={styles.empty}>
                      No menu items found. Fill in the form above or clear your search/filters.
                    </Text>
                  </View>
                ) : (
                  <FlatList
                    data={filteredItems}
                    keyExtractor={(item) => item.id}
                    scrollEnabled={false}
                    renderItem={({ item }) => (
                      <View style={styles.itemCard}>
                        <View style={styles.row}>
                          <Text style={styles.itemTitle}>{item.dishName}</Text>
                          <Text style={styles.itemPrice}>R {item.price}</Text>
                        </View>
                        <View style={styles.tagContainer}>
                          <Text style={styles.tag}>{item.course}</Text>
                        </View>
                        <Text style={styles.itemDesc}>{item.description}</Text>

                        {/* Delete Button */}
                        <TouchableOpacity
                          style={styles.deleteBtn}
                          onPress={() => handleDeleteDish(item.id, item.dishName)}
                        >
                          <Text style={styles.deleteBtnText}>🗑️ Delete Item</Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  />
                )}
              </View>
            </>
          ) : (
            /* Statistics View Tab */
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Menu Statistics & Overview</Text>

              <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>{totalItems}</Text>
                  <Text style={styles.statLabel}>Total Items</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>R {averagePrice}</Text>
                  <Text style={styles.statLabel}>Average Price</Text>
                </View>
              </View>

              <Text style={[styles.label, { fontSize: 15, marginTop: 16 }]}>Breakdown per Course:</Text>
              <View style={styles.courseStatRow}>
                <View style={styles.courseStatCard}>
                  <Text style={styles.courseStatNum}>{courseCounts['Starter']}</Text>
                  <Text style={styles.courseStatText}>Starters</Text>
                </View>
                <View style={styles.courseStatCard}>
                  <Text style={styles.courseStatNum}>{courseCounts['Main Course']}</Text>
                  <Text style={styles.courseStatText}>Main Courses</Text>
                </View>
                <View style={styles.courseStatCard}>
                  <Text style={styles.courseStatNum}>{courseCounts['Dessert']}</Text>
                  <Text style={styles.courseStatText}>Desserts</Text>
                </View>
              </View>

              <TouchableOpacity
                style={[styles.btn, { backgroundColor: '#0f172a', marginTop: 24 }]}
                onPress={() => setShowStats(false)}
              >
                <Text style={styles.btnText}>Back to Menu</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  flexOne: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 32 },
  header: {
    backgroundColor: '#0f172a',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: { color: '#ffffff', fontSize: 22, fontWeight: 'bold' },
  headerSubtitle: { color: '#94a3b8', fontSize: 13, marginTop: 4 },
  tabToggleRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  tabBtn: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#e2e8f0',
    borderRadius: 8,
    alignItems: 'center',
  },
  tabBtnActive: { backgroundColor: '#2563eb' },
  tabBtnText: { fontSize: 13, fontWeight: '600', color: '#475569' },
  tabBtnTextActive: { color: '#ffffff' },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardTitle: { fontSize: 18, fontWeight: '700', marginBottom: 14, color: '#0f172a' },
  label: { fontSize: 13, fontWeight: '600', color: '#334155', marginTop: 8, marginBottom: 6 },
  input: {
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0f172a',
  },
  textArea: { height: 70, textAlignVertical: 'top' },
  pickerBox: {
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    overflow: 'hidden',
  },
  filterRow: { flexDirection: 'row', marginBottom: 12 },
  filterChip: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    marginRight: 8,
  },
  filterChipActive: { backgroundColor: '#0f172a', borderColor: '#0f172a' },
  filterChipText: { fontSize: 12, color: '#334155', fontWeight: '600' },
  filterChipTextActive: { color: '#ffffff' },
  btn: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 18,
  },
  btnText: { color: '#ffffff', fontSize: 15, fontWeight: '700' },
  emptyContainer: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderStyle: 'dashed',
  },
  empty: { color: '#64748b', fontSize: 13, textAlign: 'center', lineHeight: 20 },
  itemCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemTitle: { fontSize: 16, fontWeight: '700', color: '#0f172a', flex: 1 },
  itemPrice: { fontSize: 15, fontWeight: '700', color: '#059669' },
  tagContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#e0e7ff',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginVertical: 6,
  },
  tag: { fontSize: 11, fontWeight: '600', color: '#3730a3' },
  itemDesc: { fontSize: 13, color: '#475569', marginTop: 4, lineHeight: 18 },
  deleteBtn: {
    marginTop: 10,
    backgroundColor: '#fef2f2',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#fca5a5',
  },
  deleteBtnText: { color: '#dc2626', fontSize: 12, fontWeight: '600' },
  statsGrid: { flexDirection: 'row', gap: 10, marginTop: 10 },
  statBox: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  statValue: { fontSize: 20, fontWeight: 'bold', color: '#0f172a', marginBottom: 4 },
  statLabel: { fontSize: 12, color: '#64748b', fontWeight: '600' },
  courseStatRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  courseStatCard: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  courseStatNum: { fontSize: 16, fontWeight: 'bold', color: '#2563eb' },
  courseStatText: { fontSize: 11, color: '#475569', fontWeight: '600', marginTop: 2 },
});