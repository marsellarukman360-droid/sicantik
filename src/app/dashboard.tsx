import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlueHeader } from '../components/BlueHeader';
import { useAppContext } from '../context/AppContext';
import {
  COMPANY_LIST,
  LICENSING_INFO_LIST,
  PermitStatus,
} from '../data/mockPermits';
import { Colors } from '../theme/colors';

type TopCategory = 'Permohonan Izin' | 'Informasi Perizinan' | 'Perusahaan';
type StatusFilter = 'Semua' | PermitStatus;

const TOP_CATEGORIES: TopCategory[] = [
  'Permohonan Izin',
  'Informasi Perizinan',
  'Perusahaan',
];

const STATUS_FILTERS: StatusFilter[] = [
  'Semua',
  'Dalam Proses',
  'Ditetapkan',
  'Ditolak',
];

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const { userName, userInitials, permits, addPermit } = useAppContext();

  const [activeCategory, setActiveCategory] =
    useState<TopCategory>('Permohonan Izin');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'PERORANGAN' | 'PERUSAHAAN'>('ALL');

  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [notifModalOpen, setNotifModalOpen] = useState(false);
  const [menuModalOpen, setMenuModalOpen] = useState(false);

  const [newPermitTitle, setNewPermitTitle] = useState('');
  const [newPermitLocation, setNewPermitLocation] = useState('');
  const [newPermitType, setNewPermitType] = useState<'PERORANGAN' | 'PERUSAHAAN'>(
    'PERORANGAN'
  );

  const filteredPermits = useMemo(() => {
    return permits.filter((item) => {
      if (statusFilter !== 'Semua' && item.status !== statusFilter) {
        return false;
      }
      if (typeFilter !== 'ALL' && item.applicantType !== typeFilter) {
        return false;
      }
      if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.regNumber.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [permits, statusFilter, typeFilter, searchQuery]);

  const getStatusColor = (status: PermitStatus) => {
    switch (status) {
      case 'Dalam Proses':
        return Colors.statusProcess;
      case 'Ditetapkan':
        return Colors.statusApproved;
      case 'Ditolak':
        return Colors.statusRejected;
    }
  };

  const handleCreatePermit = () => {
    const title = newPermitTitle.trim() || 'Izin Usaha Mikro & Kecil';
    addPermit(title, newPermitType, newPermitLocation.trim());
    setNewPermitTitle('');
    setNewPermitLocation('');
    setCreateModalOpen(false);
    setActiveCategory('Permohonan Izin');
    setStatusFilter('Semua');
  };

  return (
    <View style={styles.container}>
      <BlueHeader>
        {/* Top Profile & Action Icons */}
        <View style={styles.topRow}>
          <View style={styles.profileRow}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>{userInitials}</Text>
            </View>
            <View>
              <Text style={styles.welcomeName}>Hai, {userName}</Text>
              <Text style={styles.welcomeSub}>Selamat Datang Kembali</Text>
            </View>
          </View>

          <View style={styles.headerIcons}>
            <Pressable
              onPress={() => setNotifModalOpen(true)}
              hitSlop={8}
              style={styles.iconBtn}
            >
              <Ionicons name="notifications-outline" size={24} color={Colors.white} />
            </Pressable>
            <Pressable
              onPress={() => setMenuModalOpen(true)}
              hitSlop={8}
              style={styles.iconBtn}
            >
              <Ionicons name="menu" size={26} color={Colors.white} />
            </Pressable>
          </View>
        </View>

        {/* Centered Header Title */}
        <Text style={styles.pageTitle}>Data Permohonan</Text>
        <Text style={styles.pageSubtitle}>
          Berikut ini adalah daftar-daftar data terkait permohonan.
        </Text>
      </BlueHeader>

      {/* Main White Sheet */}
      <View style={styles.sheet}>
        {/* Top Category Tabs */}
        <View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
            {TOP_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <Pressable
                  key={category}
                  onPress={() => setActiveCategory(category)}
                  style={[
                    styles.categoryPill,
                    active ? styles.pillActive : styles.pillInactive,
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      active ? styles.pillTextActive : styles.pillTextInactive,
                    ]}
                  >
                    {category}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {activeCategory === 'Permohonan Izin' && (
          <>
            {/* Status Filter Pills */}
            <View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.statusScroll}
              >
                {STATUS_FILTERS.map((st) => {
                  const active = statusFilter === st;
                  return (
                    <Pressable
                      key={st}
                      onPress={() => setStatusFilter(st)}
                      style={[
                        styles.statusPill,
                        active ? styles.pillActive : styles.pillInactive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusPillText,
                          active ? styles.pillTextActive : styles.pillTextInactive,
                        ]}
                      >
                        {st}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>

            {/* Dark Navy Filter Button */}
            <View style={styles.filterRow}>
              <Pressable
                onPress={() => setFilterModalOpen(true)}
                style={styles.filterButton}
              >
                <Ionicons name="filter" size={16} color={Colors.white} />
                <Text style={styles.filterButtonText}>Filter</Text>
              </Pressable>

              {(searchQuery.length > 0 || typeFilter !== 'ALL') && (
                <Pressable
                  onPress={() => {
                    setSearchQuery('');
                    setTypeFilter('ALL');
                  }}
                  style={styles.clearFilterBadge}
                >
                  <Text style={styles.clearFilterText}>Reset Filter ✕</Text>
                </Pressable>
              )}
            </View>

            {/* Permit Cards List */}
            <ScrollView
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
            >
              {filteredPermits.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Ionicons
                    name="document-text-outline"
                    size={40}
                    color={Colors.textMuted}
                  />
                  <Text style={styles.emptyText}>
                    Tidak ada permohonan dengan filter yang dipilih.
                  </Text>
                </View>
              ) : (
                filteredPermits.map((item) => (
                  <Pressable
                    key={item.id}
                    onPress={() => router.push(`/permit/${item.id}`)}
                    style={({ pressed }) => [
                      styles.permitCard,
                      pressed && { opacity: 0.92 },
                    ]}
                  >
                    <View style={styles.cardTextCol}>
                      <Text
                        style={[
                          styles.cardStatus,
                          { color: getStatusColor(item.status) },
                        ]}
                      >
                        {item.status}
                      </Text>
                      <Text style={styles.cardTitle} numberOfLines={2}>
                        {item.title}
                      </Text>
                      <Text style={styles.cardRegNumber} numberOfLines={2}>
                        {item.regNumber}
                      </Text>
                    </View>

                    <Pressable
                      onPress={() => router.push(`/permit/${item.id}`)}
                      style={styles.listActionBtn}
                    >
                      <Ionicons
                        name="list"
                        size={20}
                        color={Colors.primaryNavy}
                      />
                    </Pressable>
                  </Pressable>
                ))
              )}
            </ScrollView>
          </>
        )}

        {activeCategory === 'Informasi Perizinan' && (
          <ScrollView
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            {LICENSING_INFO_LIST.map((info) => (
              <View key={info.id} style={styles.infoCard}>
                <Text style={styles.infoCategory}>{info.category}</Text>
                <Text style={styles.cardTitle}>{info.title}</Text>
                <Text style={styles.infoDesc}>{info.description}</Text>
                <View style={styles.infoMetaRow}>
                  <Text style={styles.infoMeta}>Estimasi: {info.sla}</Text>
                  <Text style={styles.infoMeta}>Biaya: {info.fee}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        )}

        {activeCategory === 'Perusahaan' && (
          <ScrollView
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            {COMPANY_LIST.map((comp) => (
              <View key={comp.id} style={styles.infoCard}>
                <Text style={styles.statusBadgeGreen}>{comp.status}</Text>
                <Text style={styles.cardTitle}>{comp.name}</Text>
                <Text style={styles.infoDesc}>NIB: {comp.nib}</Text>
                <Text style={styles.infoDesc}>NPWP: {comp.npwp}</Text>
                <Text style={styles.cardRegNumber}>{comp.address}</Text>
              </View>
            ))}
          </ScrollView>
        )}
      </View>

      {/* Bottom Navigation Bar with Protruding Center FAB */}
      <View
        style={[
          styles.bottomNav,
          { paddingBottom: Math.max(insets.bottom, 10) },
        ]}
      >
        <Pressable
          onPress={() => setActiveCategory('Permohonan Izin')}
          style={styles.navTab}
        >
          <Ionicons name="home" size={24} color={Colors.textPrimary} />
        </Pressable>

        <View style={styles.fabSlot}>
          <Pressable
            onPress={() => setCreateModalOpen(true)}
            style={({ pressed }) => [
              styles.centerFab,
              pressed && { transform: [{ scale: 0.96 }] },
            ]}
          >
            <MaterialCommunityIcons
              name="file-document-plus-outline"
              size={24}
              color={Colors.white}
            />
          </Pressable>
        </View>

        <Pressable
          onPress={() => router.push('/document')}
          style={styles.navTab}
        >
          <MaterialCommunityIcons
            name="file-clock-outline"
            size={24}
            color="#0077D9"
          />
        </Pressable>
      </View>

      {/* Filter Modal */}
      <Modal
        visible={filterModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setFilterModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filter Permohonan</Text>
              <Pressable onPress={() => setFilterModalOpen(false)}>
                <Ionicons name="close" size={22} color={Colors.textSecondary} />
              </Pressable>
            </View>

            <Text style={styles.modalLabel}>Cari Nama Izin / Nomor Daftar</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Contoh: Dokter atau 1654"
              placeholderTextColor={Colors.textPlaceholder}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />

            <Text style={[styles.modalLabel, { marginTop: 14 }]}>
              Tipe Permohonan
            </Text>
            <View style={styles.chipRow}>
              {(['ALL', 'PERORANGAN', 'PERUSAHAAN'] as const).map((t) => {
                const active = typeFilter === t;
                return (
                  <Pressable
                    key={t}
                    onPress={() => setTypeFilter(t)}
                    style={[
                      styles.statusPill,
                      active ? styles.pillActive : styles.pillInactive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusPillText,
                        active ? styles.pillTextActive : styles.pillTextInactive,
                      ]}
                    >
                      {t === 'ALL' ? 'Semua Tipe' : t}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Pressable
              onPress={() => setFilterModalOpen(false)}
              style={styles.modalPrimaryBtn}
            >
              <Text style={styles.modalPrimaryBtnText}>Terapkan Filter</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Create Permit Modal (Center FAB) */}
      <Modal
        visible={createModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setCreateModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Ajukan Permohonan Baru</Text>
              <Pressable onPress={() => setCreateModalOpen(false)}>
                <Ionicons name="close" size={22} color={Colors.textSecondary} />
              </Pressable>
            </View>

            <Text style={styles.modalLabel}>Jenis Izin</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Contoh: (a) Izin Membangun"
              placeholderTextColor={Colors.textPlaceholder}
              value={newPermitTitle}
              onChangeText={setNewPermitTitle}
            />

            <Text style={[styles.modalLabel, { marginTop: 12 }]}>
              Lokasi Proyek / Usaha
            </Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Contoh: Jl. Pandanaran, Semarang"
              placeholderTextColor={Colors.textPlaceholder}
              value={newPermitLocation}
              onChangeText={setNewPermitLocation}
            />

            <Text style={[styles.modalLabel, { marginTop: 12 }]}>
              Tipe Pemohon
            </Text>
            <View style={styles.chipRow}>
              {(['PERORANGAN', 'PERUSAHAAN'] as const).map((t) => {
                const active = newPermitType === t;
                return (
                  <Pressable
                    key={t}
                    onPress={() => setNewPermitType(t)}
                    style={[
                      styles.statusPill,
                      active ? styles.pillActive : styles.pillInactive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusPillText,
                        active ? styles.pillTextActive : styles.pillTextInactive,
                      ]}
                    >
                      {t}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Pressable onPress={handleCreatePermit} style={styles.modalPrimaryBtn}>
              <Text style={styles.modalPrimaryBtnText}>Kirim Permohonan</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Notifications Modal */}
      <Modal
        visible={notifModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setNotifModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Notifikasi Terbaru</Text>
              <Pressable onPress={() => setNotifModalOpen(false)}>
                <Ionicons name="close" size={22} color={Colors.textSecondary} />
              </Pressable>
            </View>
            <View style={styles.notifItem}>
              <Text style={styles.notifTitle}>Berkas Sedang Diperiksa</Text>
              <Text style={styles.notifBody}>
                Permohonan (a) Izin Membangun saat ini berada pada tahap Menerima &
                Memeriksa Berkas.
              </Text>
            </View>
            <View style={styles.notifItem}>
              <Text style={styles.notifTitle}>Dokumen Izin Terbit</Text>
              <Text style={styles.notifBody}>
                Peraturan Pengelolaan Informasi Publik telah ditetapkan dan siap
                diunduh.
              </Text>
            </View>
          </View>
        </View>
      </Modal>

      {/* Hamburger Menu Modal */}
      <Modal
        visible={menuModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuModalOpen(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setMenuModalOpen(false)}
        >
          <View style={styles.modalSheet}>
            <Text style={[styles.modalTitle, { marginBottom: 12 }]}>
              Navigasi Cepat Prototipe
            </Text>
            <Pressable
              onPress={() => {
                setMenuModalOpen(false);
                router.push('/document');
              }}
              style={styles.menuRow}
            >
              <Ionicons name="document-text-outline" size={20} color={Colors.primaryNavy} />
              <Text style={styles.menuRowText}>Preview Dokumen Izin</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                setMenuModalOpen(false);
                router.push('/register');
              }}
              style={styles.menuRow}
            >
              <Ionicons name="person-add-outline" size={20} color={Colors.primaryNavy} />
              <Text style={styles.menuRowText}>Halaman Registrasi Pemohon</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                setMenuModalOpen(false);
                router.replace('/');
              }}
              style={styles.menuRow}
            >
              <Ionicons name="log-out-outline" size={20} color={Colors.danger} />
              <Text style={[styles.menuRowText, { color: Colors.danger }]}>
                Keluar ke Halaman Login
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.avatarPurple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  welcomeName: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  welcomeSub: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconBtn: {
    padding: 4,
  },
  pageTitle: {
    color: Colors.white,
    fontSize: 19,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 20,
  },
  pageSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    textAlign: 'center',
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
  categoryScroll: {
    paddingHorizontal: 20,
    gap: 8,
  },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 8,
  },
  statusScroll: {
    paddingHorizontal: 20,
    gap: 8,
    marginTop: 16,
  },
  statusPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  pillActive: {
    backgroundColor: Colors.tabActiveBg,
  },
  pillInactive: {
    backgroundColor: Colors.tabInactiveBg,
  },
  categoryText: {
    fontSize: 13,
  },
  statusPillText: {
    fontSize: 12.5,
  },
  pillTextActive: {
    color: Colors.tabActiveText,
    fontWeight: '700',
  },
  pillTextInactive: {
    color: Colors.tabInactiveText,
    fontWeight: '500',
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
    marginTop: 16,
    marginBottom: 10,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.primaryDark,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 22,
  },
  filterButtonText: {
    color: Colors.white,
    fontSize: 13.5,
    fontWeight: '600',
  },
  clearFilterBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  clearFilterText: {
    fontSize: 12,
    color: Colors.primaryNavy,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 28,
    gap: 12,
  },
  permitCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardTextCol: {
    flex: 1,
    paddingRight: 14,
  },
  cardStatus: {
    fontSize: 12.5,
    fontWeight: '600',
    marginBottom: 2,
  },
  cardTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 3,
  },
  cardRegNumber: {
    fontSize: 12,
    color: Colors.textMuted,
    lineHeight: 17,
  },
  listActionBtn: {
    width: 54,
    height: 44,
    borderRadius: 10,
    backgroundColor: Colors.listButtonBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    gap: 6,
  },
  infoCategory: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.accentCyan,
  },
  infoDesc: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
  infoMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  infoMeta: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryNavy,
  },
  statusBadgeGreen: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.statusApproved,
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 10,
  },
  emptyText: {
    fontSize: 13.5,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  bottomNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 10,
  },
  navTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  fabSlot: {
    flex: 1,
    alignItems: 'center',
  },
  centerFab: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: Colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -30,
    borderWidth: 3,
    borderColor: Colors.white,
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 6,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 22,
    paddingBottom: 30,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.primaryNavy,
  },
  modalLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  modalInput: {
    height: 46,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  modalPrimaryBtn: {
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalPrimaryBtnText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '600',
  },
  notifItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 4,
  },
  notifTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  notifBody: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  menuRowText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
});
