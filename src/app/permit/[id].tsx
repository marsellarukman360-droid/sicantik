import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BlueHeader } from '../../components/BlueHeader';
import { useAppContext } from '../../context/AppContext';
import { ProcessStepStatus } from '../../data/mockPermits';
import { Colors } from '../../theme/colors';

type DetailTab = 'Persyaratan' | 'Proyek' | 'Form' | 'Proses Pengajuan';

const DETAIL_TABS: DetailTab[] = [
  'Persyaratan',
  'Proyek',
  'Form',
  'Proses Pengajuan',
];

export default function PermitDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { permits } = useAppContext();

  const permit = useMemo(
    () => permits.find((p) => p.id === id) ?? permits[0],
    [permits, id]
  );

  // Default to "Proses Pengajuan" to match the tracking design screenshot
  const [activeTab, setActiveTab] = useState<DetailTab>('Proses Pengajuan');

  const renderNode = (status: ProcessStepStatus) => {
    if (status === 'Selesai') {
      return (
        <View style={[styles.nodeCircle, styles.nodeDone]}>
          <Ionicons name="checkmark" size={10} color={Colors.white} />
        </View>
      );
    }
    if (status === 'Proses') {
      return <View style={[styles.nodeCircle, styles.nodeActive]} />;
    }
    return <View style={[styles.nodeCircle, styles.nodeWaiting]} />;
  };

  return (
    <View style={styles.container}>
      <BlueHeader>
        {/* Top Navigation Row */}
        <View style={styles.headerTopRow}>
          <Pressable onPress={() => router.back()} style={styles.backSquareBtn}>
            <Ionicons name="chevron-back" size={20} color={Colors.primaryNavy} />
          </Pressable>
          <Text style={styles.headerTitle}>Detail Permohonan</Text>
        </View>

        {/* Permit Summary Header */}
        <View style={styles.summaryBlock}>
          <Text style={styles.stageLabel}>{permit.currentStage}</Text>
          <Text style={styles.permitTitle}>{permit.title}</Text>
          <Text style={styles.regNumber}>{permit.regNumber}</Text>
          <Text style={styles.applicantType}>
            Tipe Permohonan: {permit.applicantType}
          </Text>
        </View>
      </BlueHeader>

      {/* Main White Sheet */}
      <View style={styles.sheet}>
        {/* Horizontal Tabs */}
        <View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsScroll}
          >
            {DETAIL_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <Pressable
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  style={[
                    styles.tabPill,
                    active ? styles.tabActive : styles.tabInactive,
                  ]}
                >
                  <Text
                    style={[
                      styles.tabText,
                      active ? styles.tabTextActive : styles.tabTextInactive,
                    ]}
                  >
                    {tab}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <ScrollView
          contentContainerStyle={styles.bodyContent}
          showsVerticalScrollIndicator={false}
        >
          {activeTab === 'Proses Pengajuan' && (
            <View style={styles.timelineContainer}>
              {permit.timeline.map((step, index) => {
                const isLast = index === permit.timeline.length - 1;
                const lineDone = step.status === 'Selesai';

                return (
                  <View key={step.id} style={styles.timelineRow}>
                    {/* Timeline Left Rail */}
                    <View style={styles.railCol}>
                      <View style={styles.nodeWrapper}>
                        {renderNode(step.status)}
                      </View>
                      {!isLast && (
                        <View
                          style={[
                            styles.railLine,
                            lineDone
                              ? styles.railLineDone
                              : styles.railLinePending,
                          ]}
                        />
                      )}
                    </View>

                    {/* Timeline Detail Card */}
                    <View style={styles.timelineCard}>
                      <Text style={styles.cardLine}>
                        Nama Proses : {step.name}
                      </Text>
                      <Text style={styles.cardLine}>
                        Status : {step.status}
                      </Text>
                      <Text style={styles.cardLine}>
                        Tanggal Selesai : {step.completedAt}
                      </Text>
                    </View>
                  </View>
                );
              })}

              {/* Quick Action to Preview Issued / Draft Document */}
              <Pressable
                onPress={() => router.push('/document')}
                style={({ pressed }) => [
                  styles.previewDocBtn,
                  pressed && { opacity: 0.9 },
                ]}
              >
                <Ionicons
                  name="document-text-outline"
                  size={18}
                  color={Colors.white}
                />
                <Text style={styles.previewDocBtnText}>
                  Preview Dokumen Izin
                </Text>
              </Pressable>
            </View>
          )}

          {activeTab === 'Persyaratan' && (
            <View style={styles.sectionList}>
              {permit.requirements.map((req) => (
                <View key={req.id} style={styles.infoCard}>
                  <View style={styles.reqHeader}>
                    <Text style={styles.reqTitle}>{req.name}</Text>
                    <View
                      style={[
                        styles.reqBadge,
                        req.verified ? styles.reqBadgeOk : styles.reqBadgeWait,
                      ]}
                    >
                      <Text
                        style={[
                          styles.reqBadgeText,
                          req.verified
                            ? styles.reqBadgeTextOk
                            : styles.reqBadgeTextWait,
                        ]}
                      >
                        {req.verified ? 'Terverifikasi' : 'Menunggu'}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.reqFile}>Berkas: {req.fileName}</Text>
                </View>
              ))}
            </View>
          )}

          {activeTab === 'Proyek' && (
            <View style={styles.infoCard}>
              <Text style={styles.sectionHeading}>Informasi Lokasi & Proyek</Text>
              <View style={styles.detailPair}>
                <Text style={styles.detailKey}>Lokasi Kegiatan</Text>
                <Text style={styles.detailVal}>{permit.projectLocation}</Text>
              </View>
              <View style={styles.detailPair}>
                <Text style={styles.detailKey}>Nilai Investasi</Text>
                <Text style={styles.detailVal}>{permit.projectValue}</Text>
              </View>
              <View style={styles.detailPair}>
                <Text style={styles.detailKey}>Tanggal Pengajuan</Text>
                <Text style={styles.detailVal}>{permit.submittedDate}</Text>
              </View>
            </View>
          )}

          {activeTab === 'Form' && (
            <View style={styles.infoCard}>
              <Text style={styles.sectionHeading}>Data Formulir Pemohon</Text>
              <View style={styles.detailPair}>
                <Text style={styles.detailKey}>Nama Pemohon</Text>
                <Text style={styles.detailVal}>{permit.applicantName}</Text>
              </View>
              <View style={styles.detailPair}>
                <Text style={styles.detailKey}>Nomor Identitas (NIK)</Text>
                <Text style={styles.detailVal}>{permit.identityNumber}</Text>
              </View>
              <View style={styles.detailPair}>
                <Text style={styles.detailKey}>Tipe Permohonan</Text>
                <Text style={styles.detailVal}>{permit.applicantType}</Text>
              </View>
              <View style={styles.detailPair}>
                <Text style={styles.detailKey}>Status Terkini</Text>
                <Text style={styles.detailVal}>{permit.status}</Text>
              </View>
            </View>
          )}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  backSquareBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.white,
  },
  summaryBlock: {
    marginTop: 18,
    gap: 3,
  },
  stageLabel: {
    fontSize: 12.5,
    color: '#D8EEFF',
    fontWeight: '500',
  },
  permitTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
  },
  regNumber: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
  },
  applicantType: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
  },
  sheet: {
    flex: 1,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -24,
    paddingTop: 18,
  },
  tabsScroll: {
    paddingHorizontal: 18,
    gap: 8,
  },
  tabPill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: Colors.tabActiveBg,
  },
  tabInactive: {
    backgroundColor: Colors.tabInactiveBg,
  },
  tabText: {
    fontSize: 13,
  },
  tabTextActive: {
    color: Colors.tabActiveText,
    fontWeight: '700',
  },
  tabTextInactive: {
    color: Colors.tabInactiveText,
    fontWeight: '500',
  },
  bodyContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 32,
  },
  timelineContainer: {
    paddingTop: 4,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  railCol: {
    width: 28,
    alignItems: 'center',
  },
  nodeWrapper: {
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nodeCircle: {
    width: 15,
    height: 15,
    borderRadius: 7.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeDone: {
    backgroundColor: Colors.nodeDone,
  },
  nodeActive: {
    backgroundColor: Colors.nodeActive,
    borderWidth: 2,
    borderColor: Colors.nodeActiveRing,
  },
  nodeWaiting: {
    backgroundColor: Colors.nodeWaiting,
    borderWidth: 2,
    borderColor: Colors.nodeWaitingBorder,
  },
  railLine: {
    width: 2,
    flex: 1,
    marginTop: -12,
    marginBottom: -12,
  },
  railLineDone: {
    backgroundColor: Colors.nodeDone,
  },
  railLinePending: {
    backgroundColor: '#E2E8F0',
  },
  timelineCard: {
    flex: 1,
    backgroundColor: Colors.surfaceLight,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginLeft: 8,
    marginBottom: 14,
    gap: 2,
  },
  cardLine: {
    fontSize: 13,
    color: '#1E293B',
    lineHeight: 19,
  },
  previewDocBtn: {
    marginTop: 10,
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.primaryDark,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  previewDocBtnText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  sectionList: {
    gap: 12,
  },
  infoCard: {
    backgroundColor: Colors.surfaceLight,
    borderRadius: 12,
    padding: 16,
    gap: 10,
  },
  reqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  reqTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  reqBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  reqBadgeOk: {
    backgroundColor: Colors.statusApprovedBg,
  },
  reqBadgeWait: {
    backgroundColor: Colors.statusProcessBg,
  },
  reqBadgeText: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  reqBadgeTextOk: {
    color: Colors.statusApproved,
  },
  reqBadgeTextWait: {
    color: Colors.statusProcess,
  },
  reqFile: {
    fontSize: 12.5,
    color: Colors.textSecondary,
  },
  sectionHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primaryNavy,
    marginBottom: 4,
  },
  detailPair: {
    gap: 2,
  },
  detailKey: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  detailVal: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
});
