import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
  TouchableOpacity 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS } from '../constants/theme';
import Card from '../components/Card';

export default function ExploreScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All', icon: 'apps' },
    { id: 'design', name: 'Design', icon: 'color-palette' },
    { id: 'development', name: 'Development', icon: 'code-slash' },
    { id: 'business', name: 'Business', icon: 'briefcase' },
    { id: 'marketing', name: 'Marketing', icon: 'megaphone' },
  ];

  const items = [
    { 
      id: 1, 
      title: 'UI Design Masterclass', 
      category: 'design',
      price: '$49',
      rating: 4.9,
      students: '2.5K',
      image: 'https://via.placeholder.com/150/6366F1/FFFFFF?text=UI'
    },
    { 
      id: 2, 
      title: 'React Native Complete Guide', 
      category: 'development',
      price: '$59',
      rating: 4.8,
      students: '3.2K',
      image: 'https://via.placeholder.com/150/EC4899/FFFFFF?text=RN'
    },
    { 
      id: 3, 
      title: 'Business Strategy 101', 
      category: 'business',
      price: '$39',
      rating: 4.7,
      students: '1.8K',
      image: 'https://via.placeholder.com/150/10B981/FFFFFF?text=BS'
    },
    { 
      id: 4, 
      title: 'Digital Marketing Pro', 
      category: 'marketing',
      price: '$45',
      rating: 4.6,
      students: '2.1K',
      image: 'https://via.placeholder.com/150/F59E0B/FFFFFF?text=DM'
    },
    { 
      id: 5, 
      title: 'Advanced Figma Techniques', 
      category: 'design',
      price: '$55',
      rating: 4.9,
      students: '1.9K',
      image: 'https://via.placeholder.com/150/6366F1/FFFFFF?text=FG'
    },
    { 
      id: 6, 
      title: 'Full Stack Development', 
      category: 'development',
      price: '$69',
      rating: 4.8,
      students: '4.2K',
      image: 'https://via.placeholder.com/150/EC4899/FFFFFF?text=FS'
    },
  ];

  const filteredItems = selectedCategory === 'all' 
    ? items 
    : items.filter(item => item.category === selectedCategory);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore</Text>
        <TouchableOpacity>
          <Ionicons name="search" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* Categories Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesScroll}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryChip,
              selectedCategory === category.id && styles.categoryChipActive
            ]}
            onPress={() => setSelectedCategory(category.id)}
          >
            <Ionicons 
              name={category.icon} 
              size={20} 
              color={selectedCategory === category.id ? COLORS.white : COLORS.textSecondary}
              style={styles.categoryIcon}
            />
            <Text style={[
              styles.categoryText,
              selectedCategory === category.id && styles.categoryTextActive
            ]}>
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Items Grid */}
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.itemsContainer}
      >
        <View style={styles.itemsGrid}>
          {filteredItems.map((item) => (
            <Card 
              key={item.id}
              style={styles.itemCard}
              onPress={() => navigation.navigate('Details', { item })}
            >
              <View style={[styles.itemImage, { backgroundColor: item.image.includes('6366F1') ? '#6366F1' : item.image.includes('EC4899') ? '#EC4899' : item.image.includes('10B981') ? '#10B981' : '#F59E0B' }]}>
                <Text style={styles.itemImageText}>{item.title.substring(0, 2)}</Text>
              </View>
              <View style={styles.itemContent}>
                <Text style={styles.itemTitle} numberOfLines={2}>{item.title}</Text>
                <View style={styles.itemMeta}>
                  <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={14} color="#F59E0B" />
                    <Text style={styles.ratingText}>{item.rating}</Text>
                  </View>
                  <View style={styles.studentsContainer}>
                    <Ionicons name="people" size={14} color={COLORS.textLight} />
                    <Text style={styles.studentsText}>{item.students}</Text>
                  </View>
                </View>
                <Text style={styles.itemPrice}>{item.price}</Text>
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  categoriesScroll: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  categoriesContent: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.grayLight,
    marginRight: SPACING.sm,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
  },
  categoryIcon: {
    marginRight: 4,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  categoryTextActive: {
    color: COLORS.white,
  },
  itemsContainer: {
    padding: SPACING.md,
  },
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -SPACING.xs,
  },
  itemCard: {
    width: '48%',
    margin: SPACING.xs,
    padding: 0,
    overflow: 'hidden',
  },
  itemImage: {
    width: '100%',
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemImageText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  itemContent: {
    padding: SPACING.md,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    height: 36,
  },
  itemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginLeft: 2,
  },
  studentsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  studentsText: {
    fontSize: 12,
    color: COLORS.textLight,
    marginLeft: 2,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
});
