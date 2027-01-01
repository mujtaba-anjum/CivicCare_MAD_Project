import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../../components/AppButton';
import CategoryIcon from '../../components/CategoryIcon';
import Popup from '../../components/Popup';
import EmptyState from '../../components/EmptyState';
import FormField from '../../components/FormField';
import StatusBadge from '../../components/StatusBadge';
import StatusTimeline from '../../components/StatusTimeline';
import { useReports } from '../../context/ReportsContext';
import { useSession } from '../../context/SessionContext';
import { CATEGORIES, DEPARTMENTS, STATUSES, iconForCategory } from '../../data/appData';
import { colors, radius, shadow, spacing } from '../../theme/theme';
import { formatDate } from '../../utils/formatDate';

export default function ReportDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { user } = useSession();
  const { getReport, updateReport } = useReports();
  const report = getReport(id);
  const isAdmin = user?.role === 'admin';

  const [status, setStatus] = useState(report?.status ?? 'Pending');
  const [department, setDepartment] = useState(report?.department ?? null);
  const [note, setNote] = useState(report?.adminNote ?? '');
  const [saving, setSaving] = useState(false);
  const [popup, setPopup] = useState('');

  if (!report) {
    return (
      <View style={styles.flex}>
        <EmptyState icon="🔍" message="This report could not be found." />
      </View>
    );
  }

  const tint = CATEGORIES.find((c) => c.label === report.category)?.tint ?? 'primary';

  async function handleSave() {
    setSaving(true);
    const result = await updateReport(report.id, {
      status,
      department,
      adminNote: note.trim(),
    });
    setSaving(false);

    if (!result.ok) {
      setPopup(result.error);
      return;
    }

    router.back();
  }

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.container}>
      
      <View style={styles.card}>
        <View style={styles.titleRow}>
          <CategoryIcon icon={iconForCategory(report.category)} tint={tint} size={48} />
          <View style={styles.titleCol}>
            <Text style={styles.category}>{report.category}</Text>
            <View style={styles.placeRow}>
              <Ionicons name="location-outline" size={13} color={colors.textMuted} />
              <Text style={styles.place}>{report.location}</Text>
            </View>
          </View>
          <StatusBadge status={report.status} />
        </View>

        <View style={styles.timelineWrap}>
          <StatusTimeline status={report.status} />
        </View>
      </View>

      
      {report.photoUrl ? (
        <Image source={{ uri: report.photoUrl }} style={styles.photoImage} resizeMode="cover" />
      ) : (
        <View style={styles.photo}>
          <Ionicons name="image-outline" size={30} color={colors.primaryText} />
          <Text style={styles.photoText}>No photo attached</Text>
        </View>
      )}

      
      <View style={styles.card}>
        <Detail icon="document-text-outline" label="Description" value={report.description} />
        <Detail icon="person-outline" label="Reported by" value={report.userName} />
        <Detail icon="calendar-outline" label="Reported on" value={formatDate(report.createdAt)} />
        <Detail icon="construct-outline" label="Assigned to" value={describeAssignment(report.department)} />
        <Detail icon="chatbubble-ellipses-outline" label="Office note" value={report.adminNote || 'No note yet'} last />
      </View>

      
      {isAdmin && (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Office actions</Text>

          <Text style={styles.label}>Change status</Text>
          <View style={styles.chips}>
            {STATUSES.map((item) => (
              <Chip key={item} label={item} selected={status === item} onPress={() => setStatus(item)} />
            ))}
          </View>

          <Text style={styles.label}>Send to department</Text>
          <View style={styles.chips}>
            {DEPARTMENTS.map((item) => (
              <Chip
                key={item.name}
                label={item.name}
                selected={department === item.name}
                onPress={() => setDepartment(item.name)}
              />
            ))}
          </View>

          <FormField
            label="Note for resident"
            placeholder="Short update, e.g. work starts Monday"
            multiline
            value={note}
            onChangeText={setNote}
          />

          <AppButton
            title={saving ? 'Saving...' : 'Save changes'}
            icon="checkmark"
            onPress={saving ? undefined : handleSave}
          />
        </View>
      )}

      <Popup message={popup} title="Report" onClose={() => setPopup('')} />
    </ScrollView>
  );
}

function describeAssignment(departmentName) {
  const department = DEPARTMENTS.find((item) => item.name === departmentName);
  return department ? `${department.name} — lead: ${department.lead}` : 'Not sent to a department yet';
}

function Detail({ icon, label, value, last }) {
  return (
    <View style={[styles.detail, last && styles.detailLast]}>
      <Ionicons name={icon} size={18} color={colors.primaryDeep} style={styles.detailIcon} />
      <View style={styles.detailText}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );
}

function Chip({ label, selected, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, selected && styles.chipSelected]}>
      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    padding: spacing.md,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadow,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleCol: {
    flex: 1,
    marginLeft: spacing.sm,
    marginRight: spacing.sm,
  },
  category: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
  },
  placeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  place: {
    fontSize: 13,
    color: colors.textMuted,
  },
  timelineWrap: {
    marginTop: spacing.lg,
  },
  photo: {
    height: 150,
    borderRadius: radius.lg,
    backgroundColor: colors.photoPlaceholder,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: spacing.md,
  },
  photoImage: {
    width: '100%',
    height: 220,
    borderRadius: radius.lg,
    backgroundColor: colors.photoPlaceholder,
    marginBottom: spacing.md,
  },
  photoText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primaryText,
  },
  detail: {
    flexDirection: 'row',
    paddingBottom: spacing.md,
    marginBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  detailLast: {
    paddingBottom: 0,
    marginBottom: 0,
    borderBottomWidth: 0,
  },
  detailIcon: {
    marginTop: 1,
    marginRight: spacing.sm,
  },
  detailText: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.text,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.md,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceSoft,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryDeep,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  chipTextSelected: {
    color: colors.primaryText,
    fontWeight: '700',
  },
});
