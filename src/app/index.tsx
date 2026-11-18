import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

const courseCategories = ['All', 'Starter', 'Main Course', 'Dessert'];

const dietaryOptions = [
  { id: 'gf', label: 'Gluten-Free', icon: '🌾❌' },
  { id: 'veg', label: 'Vegetarian', icon: '🌱' },
  { id: 'nuts', label: 'Contains Nuts', icon: '🥜' },
  { id: 'dairy', label: 'Dairy-Free', icon: '🥛❌' },
];

interface MenuItem {
  id: string;
  name: string;
  description: string;
  course: string;
  price: string;
  dietary: string[];
}

type DietarySelection = Record<string, boolean>;

export default function App() {
  const [activeTab, setActiveTab] = useState('menu'); // 'menu' | 'addDish' | 'stats'
  
  // Form State
  const [dishName, setDishName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState('Starter');
  const [price, setPrice] = useState('');
  const [selectedDietary, setSelectedDietary] = useState<DietarySelection>({});

  // Editing State
  const [editingId, setEditingId] = useState<string | null>(null);

  // Menu items list starts completely empty for your own menu entries
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilterCourse, setSelectedFilterCourse] = useState('All');

  const toggleDietary = (id: string) => {
    setSelectedDietary((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSaveDish = () => {
    if (!dishName.trim()) {
      Alert.alert('Validation Error', 'A Dish Name is mandatory.');
      return;
    }
    if (!price.trim() || isNaN(Number(price)) || parseFloat(price) <= 0) {
      Alert.alert('Validation Error', 'A valid numeric Price greater than 0 is required.');
      return;
    }

    const dietaryTags = dietaryOptions
      .filter((t) => selectedDietary[t.id])
      .map((t) => t.label);

    if (editingId) {
      // Update existing item
      setMenuItems((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                name: dishName.trim(),
                description: description.trim(),
                course,
                price: parseFloat(price).toFixed(2),
                dietary: dietaryTags,
              }
            : item
        )
      );
      Alert.alert('✅ Success', `"${dishName.trim()}" successfully updated.`);
      setEditingId(null);
    } else {
      // Add new item
      const newItem: MenuItem = {
        id: Date.now().toString(),
        name: dishName.trim(),
        description: description.trim(),
        course,
        price: parseFloat(price).toFixed(2),
        dietary: dietaryTags,
      };
      setMenuItems((prev) => [newItem, ...prev]);
      Alert.alert('✅ Success', `"${newItem.name}" successfully added to catalogue.`);
    }

    // Reset Form
    setDishName('');
    setDescription('');
    setCourse('Starter');
    setPrice('');
    setSelectedDietary({});
    setActiveTab('menu');
  };

  const handleEditDish = (item: MenuItem) => {
    setEditingId(item.id);
    setDishName(item.name);
    setDescription(item.description);
    setCourse(item.course);
    setPrice(item.price);
    
    const dietaryMap: DietarySelection = {};
    dietaryOptions.forEach((opt) => {
      if (item.dietary && item.dietary.includes(opt.label)) {
        dietaryMap[opt.id] = true;
      }
    });
    setSelectedDietary(dietaryMap);
    setActiveTab('addDish');
  };

  const handleDeleteDish = (id: string, name: string) => {
    Alert.alert(
      'Confirm Deletion',
      `Are you sure you want to delete "${name}" from the menu?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setMenuItems((prev) => prev.filter((item) => item.id !== id));
            Alert.alert('Deleted', `"${name}" removed from catalogue.`);
          },
        },
      ]
    );
  };

  const handleClearSearchFilter = () => {
    setSearchQuery('');
    setSelectedFilterCourse('All');
  };

  // Filtered & Searched Menu Items
  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse =
      selectedFilterCourse === 'All' || item.course === selectedFilterCourse;
    return matchesSearch && matchesCourse;
  });

  // Statistics Calculations
  const totalItems = menuItems.length;
  const averagePrice =
    totalItems > 0
      ? (
          menuItems.reduce((acc, item) => acc + parseFloat(item.price), 0) /
          totalItems
        ).toFixed(2)
      : '0.00';

  const courseCounts = {
    Starter: menuItems.filter((i) => i.course === 'Starter').length,
    'Main Course': menuItems.filter((i) => i.course === 'Main Course').length,
    Dessert: menuItems.filter((i) => i.course === 'Dessert').length,
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Header */}
      <View style={styles.topHeader}>
        <View style={styles.topHeaderRow}>
          <View style={styles.profileBox}>
            <Text style={styles.profileInitial}>C</Text>
          </View>
          <View>
            <Text style={styles.globalHeaderTitle}>Christoffel inc.</Text>
            <Text style={styles.globalHeaderSubtitle}>Menu Catalog & Management</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => Alert.alert('Status', 'System fully operational.')}>
          <Text style={styles.notificationBell}>🔔</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flexOne}
      >
        <ScrollView contentContainerStyle={styles.scroll}>
          
          {/* TAB 1: MENU CATALOGUE */}
          {activeTab === 'menu' && (
            <View>
              {/* Search Bar */}
              <View style={styles.searchContainer}>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search dish by name..."
                  placeholderTextColor="#888"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
                {searchQuery !== '' && (
                  <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearSearchBtn}>
                    <Text style={styles.clearSearchText}>✕</Text>
                  </TouchableOpacity>
                )}
              </View>

              {/* Course Filters */}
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
                      {cat} {cat === 'All' ? `(${menuItems.length})` : `(${menuItems.filter(i => i.course === cat).length})`}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {(searchQuery !== '' || selectedFilterCourse !== 'All') && (
                <TouchableOpacity style={styles.resetFiltersBtn} onPress={handleClearSearchFilter}>
                  <Text style={styles.resetFiltersText}>Clear Search & Filters</Text>
                </TouchableOpacity>
              )}

              {/* Catalogue Header & Count */}
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.sectionHeading}>Menu Catalogue ({filteredItems.length})</Text>
                <TouchableOpacity
                  style={styles.addInlineBtn}
                  onPress={() => {
                    setEditingId(null);
                    setDishName('');
                    setDescription('');
                    setCourse('Starter');
                    setPrice('');
                    setSelectedDietary({});
                    setActiveTab('addDish');
                  }}
                >
                  <Text style={styles.addInlineBtnText}>+ Add New Dish</Text>
                </TouchableOpacity>
              </View>

              {filteredItems.length === 0 ? (
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyIcon}>🍽️</Text>
                  <Text style={styles.emptyTitle}>No Menu Items Found</Text>
                  <Text style={styles.emptyText}>
                    Your menu is empty. Tap below to add your first custom dish!
                  </Text>
                  <TouchableOpacity
                    style={styles.emptyResetBtn}
                    onPress={() => {
                      setEditingId(null);
                      setDishName('');
                      setDescription('');
                      setCourse('Starter');
                      setPrice('');
                      setSelectedDietary({});
                      setActiveTab('addDish');
                    }}
                  >
                    <Text style={styles.emptyResetText}>+ Add First Dish</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <FlatList
                  data={filteredItems}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                  renderItem={({ item }) => (
                    <View style={styles.menuItemCard}>
                      <View style={styles.menuItemTopRow}>
                        <View style={styles.badgeContainer}>
                          <Text style={styles.badgeText}>{item.course}</Text>
                        </View>
                        <Text style={styles.menuItemPrice}>R {item.price}</Text>
                      </View>

                      <Text style={styles.menuItemTitle}>{item.name}</Text>
                      <Text style={styles.menuItemDesc}>{item.description}</Text>

                      {item.dietary && item.dietary.length > 0 && (
                        <View style={styles.dietaryListRow}>
                          {item.dietary.map((d, index) => (
                            <Text key={index} style={styles.dietaryBadge}>• {d}</Text>
                          ))}
                        </View>
                      )}

                      <View style={styles.cardActionsRow}>
                        <TouchableOpacity
                          style={styles.editBtn}
                          onPress={() => handleEditDish(item)}
                        >
                          <Text style={styles.editBtnText}>✏️ Edit</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.deleteBtn}
                          onPress={() => handleDeleteDish(item.id, item.name)}
                        >
                          <Text style={styles.deleteBtnText}>🗑️ Delete</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                />
              )}
            </View>
          )}

          {/* TAB 2: ADD / EDIT DISH FORM */}
          {activeTab === 'addDish' && (
            <View style={styles.card}>
              <View style={styles.formHeaderRow}>
                <Text style={styles.sectionHeading}>
                  {editingId ? 'Edit Menu Item' : 'Add New Dish'}
                </Text>
                <TouchableOpacity onPress={() => setActiveTab('menu')}>
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.sectionHelper}>
                {editingId
                  ? 'Update dish specifications, course assignment, and pricing.'
                  : 'Enter dish specifications and pricing to expand your catalogue.'}
              </Text>

              <Text style={styles.label}>Dish Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Seared Wagyu Beef Ribeye"
                value={dishName}
                onChangeText={setDishName}
              />

              <Text style={styles.label}>Select Course *</Text>
              <View style={styles.courseRow}>
                {['Starter', 'Main Course', 'Dessert'].map((c) => (
                  <TouchableOpacity
                    key={c}
                    style={[styles.courseButton, course === c && styles.courseButtonActive]}
                    onPress={() => setCourse(c)}
                  >
                    <Text style={[styles.courseButtonText, course === c && styles.courseButtonTextActive]}>
                      {c}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.label}>Gross Menu Price (R) *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 185.00"
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
              />

              <Text style={styles.label}>Description & Technique</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Describe culinary preparations, ingredients, and plating details..."
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={4}
              />

              <Text style={styles.label}>Dietary Classifications</Text>
              <View style={styles.dietaryContainer}>
                {dietaryOptions.map((tag) => (
                  <TouchableOpacity
                    key={tag.id}
                    style={[styles.dietaryChip, selectedDietary[tag.id] && styles.dietaryChipActive]}
                    onPress={() => toggleDietary(tag.id)}
                  >
                    <Text
                      style={[
                        styles.dietaryChipText,
                        selectedDietary[tag.id] && styles.dietaryChipTextActive,
                      ]}
                    >
                      {tag.icon} {tag.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity style={styles.btnPrimary} onPress={handleSaveDish}>
                <Text style={styles.btnPrimaryText}>
                  {editingId ? '✓ Save Changes' : '✓ Add Menu Item'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btnSecondary}
                onPress={() => {
                  setEditingId(null);
                  setDishName('');
                  setDescription('');
                  setPrice('');
                  setSelectedDietary({});
                  setActiveTab('menu');
                }}
              >
                <Text style={styles.btnSecondaryText}>Return to Catalogue</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* TAB 3: MENU STATISTICS DASHBOARD */}
          {activeTab === 'stats' && (
            <View style={styles.card}>
              <Text style={styles.sectionHeading}>Menu Statistics & Overview</Text>
              <Text style={styles.sectionHelper}>
                Key metrics and analytical summaries for Chef Christoffel{`'`}s menu.
              </Text>

              <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>{totalItems}</Text>
                  <Text style={styles.statLabel}>Total Menu Items</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>R {averagePrice}</Text>
                  <Text style={styles.statLabel}>Average Price</Text>
                </View>
              </View>

              <Text style={styles.subSectionTitle}>Items per Course</Text>
              <View style={styles.courseStatRow}>
                <View style={styles.courseStatCard}>
                  <Text style={styles.courseStatVal}>{courseCounts['Starter']}</Text>
                  <Text style={styles.courseStatLbl}>Starters</Text>
                </View>
                <View style={styles.courseStatCard}>
                  <Text style={styles.courseStatVal}>{courseCounts['Main Course']}</Text>
                  <Text style={styles.courseStatLbl}>Main Courses</Text>
                </View>
                <View style={styles.courseStatCard}>
                  <Text style={styles.courseStatVal}>{courseCounts['Dessert']}</Text>
                  <Text style={styles.courseStatLbl}>Desserts</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.btnPrimary}
                onPress={() => setActiveTab('menu')}
              >
                <Text style={styles.btnPrimaryText}>Back to Menu Catalogue</Text>
              </TouchableOpacity>
            </View>
          )}

        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab('menu')}
        >
          <Text style={[styles.navIcon, activeTab === 'menu' && styles.activeNavIcon]}>🍽️</Text>
          <Text style={[styles.navText, activeTab === 'menu' && styles.activeNavText]}>Menu</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => {
            setEditingId(null);
            setDishName('');
            setDescription('');
            setCourse('Starter');
            setPrice('');
            setSelectedDietary({});
            setActiveTab('addDish');
          }}
        >
          <Text style={[styles.navIcon, activeTab === 'addDish' && styles.activeNavIcon]}>➕</Text>
          <Text style={[styles.navText, activeTab === 'addDish' && styles.activeNavText]}>New Dish</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab('stats')}
        >
          <Text style={[styles.navIcon, activeTab === 'stats' && styles.activeNavIcon]}>📊</Text>
          <Text style={[styles.navText, activeTab === 'stats' && styles.activeNavText]}>Statistics</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fdfbf6' },
  flexOne: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 100 },

  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
  },
  topHeaderRow: { flexDirection: 'row', alignItems: 'center' },
  profileBox: {
    width: 34,
    height: 34,
    backgroundColor: '#1A1A1A',
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  profileInitial: { color: '#ffffff', fontWeight: '800', fontSize: 16 },
  globalHeaderTitle: { fontSize: 14, fontWeight: '800', color: '#1A1A1A' },
  globalHeaderSubtitle: { fontSize: 11, color: '#616161', marginTop: -2 },
  notificationBell: { fontSize: 20 },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  searchInput: { flex: 1, height: 46, fontSize: 14, color: '#1A1A1A' },
  clearSearchBtn: { padding: 8 },
  clearSearchText: { fontSize: 16, color: '#888', fontWeight: 'bold' },

  filterRow: { flexDirection: 'row', marginBottom: 12 },
  filterChip: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginRight: 8,
  },
  filterChipActive: { backgroundColor: '#1A1A1A', borderColor: '#1A1A1A' },
  filterChipText: { fontSize: 12, color: '#4a5568', fontWeight: '600' },
  filterChipTextActive: { color: '#ffffff' },

  resetFiltersBtn: {
    alignItems: 'center',
    paddingVertical: 6,
    marginBottom: 12,
  },
  resetFiltersText: { fontSize: 12, color: '#B71C1C', fontWeight: '700' },

  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionHeading: { fontSize: 20, fontWeight: '700', color: '#1A1A1A' },
  addInlineBtn: {
    backgroundColor: '#B71C1C',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  addInlineBtnText: { color: '#ffffff', fontSize: 12, fontWeight: '700' },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#f1f1f1',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionHelper: { fontSize: 12, color: '#757575', lineHeight: 18, marginBottom: 16 },

  formHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cancelText: { fontSize: 13, color: '#B71C1C', fontWeight: '700' },

  label: { fontSize: 12, fontWeight: '700', color: '#424242', marginTop: 14, marginBottom: 8 },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#1A1A1A',
  },
  textArea: { height: 90, textAlignVertical: 'top' },

  courseRow: { flexDirection: 'row', gap: 8 },
  courseButton: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f1f1f1',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  courseButtonActive: { backgroundColor: '#1A1A1A', borderColor: '#1A1A1A' },
  courseButtonText: { fontSize: 12, color: '#424242', fontWeight: '600' },
  courseButtonTextActive: { color: '#ffffff' },

  dietaryContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
  dietaryChip: {
    backgroundColor: '#f8fafc',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  dietaryChipActive: { borderColor: '#B71C1C', backgroundColor: '#FEF2F2' },
  dietaryChipText: { fontSize: 11, color: '#424242', fontWeight: '600' },
  dietaryChipTextActive: { color: '#B71C1C' },

  btnPrimary: {
    backgroundColor: '#B71C1C',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  btnPrimaryText: { color: '#ffffff', fontSize: 14, fontWeight: '700' },
  btnSecondary: {
    backgroundColor: 'transparent',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  btnSecondaryText: { color: '#B71C1C', fontSize: 13, fontWeight: '700' },

  emptyContainer: { padding: 40, alignItems: 'center', backgroundColor: '#fafaf9', borderRadius: 8 },
  emptyIcon: { fontSize: 36, marginBottom: 8 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  emptyText: { color: '#757575', fontSize: 12, textAlign: 'center', lineHeight: 18, marginBottom: 16 },
  emptyResetBtn: { backgroundColor: '#1A1A1A', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 6 },
  emptyResetText: { color: '#ffffff', fontSize: 12, fontWeight: '700' },

  menuItemCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderLeftWidth: 4,
    borderLeftColor: '#B71C1C',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  menuItemTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  badgeContainer: { backgroundColor: '#f1f1f1', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  badgeText: { fontSize: 10, fontWeight: '700', color: '#4a5568', textTransform: 'uppercase' },
  menuItemPrice: { fontSize: 16, fontWeight: '800', color: '#B71C1C' },
  menuItemTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 4 },
  menuItemDesc: { fontSize: 13, color: '#616161', lineHeight: 18, marginBottom: 8 },
  dietaryListRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 10 },
  dietaryBadge: { fontSize: 11, color: '#e53935', fontWeight: '600' },

  cardActionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#f1f1f1',
    paddingTop: 10,
  },
  editBtn: {
    backgroundColor: '#f1f1f1',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  editBtnText: { fontSize: 12, fontWeight: '700', color: '#1A1A1A' },
  deleteBtn: {
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  deleteBtnText: { fontSize: 12, fontWeight: '700', color: '#B71C1C' },

  statsGrid: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  statBox: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
  },
  statValue: { fontSize: 22, fontWeight: '800', color: '#1A1A1A', marginBottom: 4 },
  statLabel: { fontSize: 12, color: '#616161', fontWeight: '600', textAlign: 'center' },

  subSectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 10 },
  courseStatRow: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  courseStatCard: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
  },
  courseStatVal: { fontSize: 18, fontWeight: '800', color: '#B71C1C', marginBottom: 2 },
  courseStatLbl: { fontSize: 11, color: '#616161', fontWeight: '600', textAlign: 'center' },

  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#f1f1f1',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 10,
    zIndex: 10,
  },
  navItem: { alignItems: 'center', flex: 1 },
  navIcon: { fontSize: 18, marginBottom: 2, opacity: 0.6 },
  activeNavIcon: { opacity: 1 },
  navText: { fontSize: 10, color: '#616161', fontWeight: '600' },
  activeNavText: { color: '#B71C1C', fontWeight: '800' },
});