import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import CategoryIcon from '../components/CategoryIcon';
import FormField from '../components/FormField';
import Popup from '../components/Popup';
import { useReports } from '../context/ReportsContext';
import { useSession } from '../context/SessionContext';
import { uploadReportPhoto } from '../lib/photos';
import { CATEGORIES } from '../data/appData';
import { colors, radius, shadow, spacing } from '../theme/theme';

export default function NewReportScreen() {
  const { user } = useSession();
  const { addReport } = useReports();

  const [category, setCategory] = useState(null);
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState(null);
  const [location, setLocation] = useState('');
  const [locating, setLocating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [popup, setPopup] = useState('');

  useEffect(() => {
    if (!user) router.replace('/');
  }, [user]);

  async function pickPhoto() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setPopup('Please allow photo access to attach an image.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.5,
      base64: true,
    });
    if (!result.canceled && result.assets?.length) {
      setPhoto(result.assets[0]);
    }
  }

  async function useMyLocation() {
    setLocating(true);
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        setPopup('Please allow location access, or type your location below.');
        return;
      }
      const pos = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = pos.coords;
      let text = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
      try {
        const places = await Location.reverseGeocodeAsync({ latitude, longitude });
        const place = places?.[0];
        if (place) {
          text = [place.name, place.street, place.city]
            .filter(Boolean)
            .join(', ') || text;
        }
      } catch {
        // reverse geocoding is not available everywhere (e.g. web) — keep coordinates
      }
      setLocation(text);
    } catch {
      setPopup('Could not get your location. Please type it below.');
    } finally {
      setLocating(false);
    }
  }

  async function handleSubmit() {
    if (!user) return;
    if (!category || !description.trim() || !location.trim()) {
      setPopup('Please pick a category, describe the problem and add a location.');
      return;
    }

    setSubmitting(true);
    try {
      let photoUrl = null;
      if (photo) {
        photoUrl = await uploadReportPhoto(photo, user.id);
      }

      const result = await addReport({
        userId: user.id,
        userName: user.name,
        society: user.society,
        category,
        description: description.trim(),
        location: location.trim(),
        photoUrl,
      });

      if (!result.ok) {
        setPopup(result.error);
        return;
      }
      router.back();
    } catch (err) {
      setPopup(err.message ?? 'Could not send the report. Please try again.');
    } finally {
      setSubmitting(false);
    }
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
      {photo ? (
        <View>
          <Image source={{ uri: photo.uri }} style={styles.preview} resizeMode="cover" />
          <View style={styles.photoActions}>
            <Pressable onPress={pickPhoto} style={styles.photoAction}>
              <Ionicons name="swap-horizontal" size={16} color={colors.primaryText} />
              <Text style={styles.photoActionText}>Change</Text>
            </Pressable>
            <Pressable onPress={() => setPhoto(null)} style={styles.photoAction}>
              <Ionicons name="trash-outline" size={16} color={colors.dangerText} />
              <Text style={[styles.photoActionText, { color: colors.dangerText }]}>Remove</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <Pressable style={styles.photoBox} onPress={pickPhoto}>
          <Ionicons name="camera-outline" size={26} color={colors.accentText} />
          <Text style={styles.photoText}>Tap to add a photo</Text>
        </Pressable>
      )}

      <Text style={styles.label}>Location</Text>
      <AppButton
        title={locating ? 'Getting location...' : 'Use my location'}
        icon="location-outline"
        variant="outline"
        onPress={locating ? undefined : useMyLocation}
      />
      <FormField
        style={styles.locationInput}
        placeholder="Type or correct your location (block, street)"
        value={location}
        onChangeText={setLocation}
      />

      <AppButton
        title={submitting ? 'Sending...' : 'Submit report'}
        icon="send"
        onPress={submitting ? undefined : handleSubmit}
        style={styles.submit}
      />

      <Popup message={popup} title="New report" onClose={() => setPopup('')} />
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
  preview: {
    width: '100%',
    height: 190,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSoft,
  },
  photoActions: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  photoAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  photoActionText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primaryText,
  },
  locationInput: {
    marginTop: spacing.sm,
  },
  submit: {
    marginTop: spacing.lg,
  },
});
