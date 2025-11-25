import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
  Image 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import Button from '../components/Button';
import Card from '../components/Card';

export default function DetailsScreen({ route, navigation }) {
  const { item } = route.params || { 
    item: { 
      title: 'Project Details',
      description: 'Detailed information about this project',
      image: 'https://via.placeholder.com/400x200/6366F1/FFFFFF?text=Project'
    } 
  };

  const features = [
    { icon: 'checkmark-circle', text: 'Modern UI/UX Design' },
    { icon: 'checkmark-circle', text: 'Responsive Layout' },
    { icon: 'checkmark-circle', text: 'Cross-platform Support' },
    { icon: 'checkmark-circle', text: 'Easy to Customize' },
  ];

  const specifications = [
    { label: 'Category', value: 'Design & Development' },
    { label: 'Duration', value: '6 weeks' },
    { label: 'Status', value: 'Active' },
    { label: 'Team Size', value: '5 members' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <Image 
          source={{ uri: item.image }}
          style={styles.heroImage}
        />

        {/* Content */}
        <View style={styles.content}>
          {/* Title Section */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>{item.title}</Text>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={20} color="#F59E0B" />
              <Text style={styles.rating}>4.8</Text>
              <Text style={styles.reviews}>(124 reviews)</Text>
            </View>
          </View>

          {/* Description */}
          <Card style={styles.descriptionCard}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>
              {item.description || 'This is a comprehensive project showcasing modern design principles and cutting-edge development practices. Built with attention to detail and user experience in mind.'}
            </Text>
          </Card>

          {/* Features */}
          <Card style={styles.card}>
            <Text style={styles.sectionTitle}>Key Features</Text>
            {features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Ionicons name={feature.icon} size={24} color={COLORS.success} />
                <Text style={styles.featureText}>{feature.text}</Text>
              </View>
            ))}
          </Card>

          {/* Specifications */}
          <Card style={styles.card}>
            <Text style={styles.sectionTitle}>Specifications</Text>
            {specifications.map((spec, index) => (
              <View key={index} style={styles.specItem}>
                <Text style={styles.specLabel}>{spec.label}</Text>
                <Text style={styles.specValue}>{spec.value}</Text>
              </View>
            ))}
          </Card>

          {/* Team Section */}
          <Card style={styles.card}>
            <Text style={styles.sectionTitle}>Team Members</Text>
            <View style={styles.teamContainer}>
              {[1, 2, 3, 4, 5].map((member) => (
                <Image 
                  key={member}
                  source={{ uri: `https://via.placeholder.com/50/6366F1/FFFFFF?text=${member}` }}
                  style={styles.teamAvatar}
                />
              ))}
            </View>
          </Card>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <Button 
              title="Get Started"
              onPress={() => {}}
              style={styles.primaryButton}
            />
            <Button 
              title="Contact Team"
              variant="outline"
              onPress={() => {}}
            />
          </View>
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
  heroImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  content: {
    padding: SPACING.md,
  },
  titleSection: {
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginLeft: 4,
    marginRight: SPACING.sm,
  },
  reviews: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  descriptionCard: {
    marginBottom: SPACING.md,
  },
  card: {
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  description: {
    fontSize: 16,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  featureText: {
    fontSize: 16,
    color: COLORS.textPrimary,
    marginLeft: SPACING.md,
  },
  specItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  specLabel: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  specValue: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  teamContainer: {
    flexDirection: 'row',
    marginLeft: -8,
  },
  teamAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 3,
    borderColor: COLORS.white,
    marginLeft: -8,
  },
  actionButtons: {
    marginTop: SPACING.md,
    marginBottom: SPACING.xl,
  },
  primaryButton: {
    marginBottom: SPACING.md,
  },
});
