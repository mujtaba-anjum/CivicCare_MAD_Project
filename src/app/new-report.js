import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import CategoryIcon from '../components/CategoryIcon';
import FormField from '../components/FormField';
import { useReports } from '../context/ReportsContext';
import { useSession } from '../context/SessionContext';
import { CATEGORIES, MY_LOCATION, SAMPLE_USERS } from '../data/sampleData';
import { colors, radius, shadow, spacing } from '../theme/theme';

export default function NewReportScreen() {
  const { user: loggedInUser } = useSession();
  const user = loggedInUser ?? SAMPLE_USERS.resident;
  const { addReport } = useReports();

  const [category, setCategory] = useState(null);
  const [description, setDescription] = useState('');
  const [photoAdded, setPhotoAdded] = useState(false);
  const [location, setLocation] = useState('');

  function handleSubmit() {
    if (!category || !description.trim() || !location) {
      Alert.alert('Missing details', 'Please pick a category, describe the problem and add a location.');
      return;
    }

    addReport({
      userId: user.id,
      userName: user.name,
      society: user.society,
      category,
      description: description.trim(),
      location,
      hasPhoto: photoAdded,
    });

    Alert.alert('Report sent', 'Your report is now Pending. You can track it on My Reports.', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  }

  return (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.label}>Choose a category</Text>
      <View style={styles.grid}>
        {CATEGORIES.map((item) => {
          const selected = category === item.label;
          return (
            <Pressable
              key={item.key}
              onPress={() => setCategory(item.label)}
              style={[styles.categoryTile, selected && styles.categoryTileActive]}
            >
              <CategoryIcon icon={item.icon} tint={item.tint} size={40} />
              <Text style={[styles.categoryLabel, selected && styles.categoryLabelActive]}>
                {item.label}
              </Text>
              {selected ? (
                <View style={styles.check}>
                  <Ionicons name="checkmark-circle" size={18} color={colors.primaryDeep} />
                </View>
              ) : null}
            </Pressable>
          );
        })}
      </View>

      <FormField
        label="Description"
        placeholder="What is the problem and where exactly?"
        multiline
        value={description}
        onChangeText={setDescription}
      />

      <Text style={styles.label}>Photo (optional)</Text>
      <Pressable style={styles.photoBox} onPress={() => setPhotoAdded(!photoAdded)}>
        <Ionicons
          name={photoAdded ? 'checkmark-circle' : 'camera-outline'}
          size={26}
          color={colors.accentText}
        />
        <Text style={styles.photoText}>{photoAdded ? 'Photo added' : 'Tap to add a photo'}</Text>
      </Pressable>

      <Text style={styles.label}>Location</Text>
      <AppButton
        title={location ? 'Location added' : 'Use my location'}
        icon="location-outline"
        variant="outline"
        onPress={() => setLocation(MY_LOCATION)}
      />
      {location ? (
        <View style={styles.locationRow}>
          <Ionicons name="pin" size={14} color={colors.primaryDeep} />
          <Text style={styles.location}>{location}</Text>
        </View>
      ) : null}

      <AppButton
        title="Submit report"
        icon="send"
        onPress={handleSubmit}
        style={styles.submit}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    padding: spacing.lg,
    paddingBottom: 40,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  categoryTile: {
    width: '31%',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    ...shadow,
  },
  categoryTileActive: {
    borderColor: colors.primaryDeep,
  },
  categoryLabel: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.text,
    marginTop: 6,
    textAlign: 'center',
  },
  categoryLabelActive: {
    color: colors.primaryText,
    fontWeight: '700',
  },
  check: {
    position: 'absolute',
    top: 6,
    right: 6,
  },
  photoBox: {
    height: 110,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: spacing.md,
  },
  photoText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.accentText,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.sm,
  },
  location: {
    fontSize: 13,
    color: colors.textMuted,
  },
  submit: {
    marginTop: spacing.lg,
  },
});
