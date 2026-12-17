import React, { useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GarudaEmblem } from '../components/GarudaEmblem';
import { Colors } from '../theme/colors';

const SERIF_FONT = Platform.select({
  ios: 'Times New Roman',
  android: 'serif',
  default: 'Georgia',
});

export default function DocumentPreviewScreen() {
  const insets = useSafeAreaInsets();
  const [scale, setScale] = useState(1);

  const handleDownload = () => {
    const msg =
      'Dokumen Perizinan (Perwal_Semarang_No_35_2017.pdf) berhasil diunduh ke perangkat Anda.';
    if (Platform.OS === 'web') {
      window.alert(msg);
    } else {
      Alert.alert('Unduh Berhasil', msg);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Top White Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Preview Dokumen</Text>
        </View>

        <Pressable onPress={handleDownload} hitSlop={10} style={styles.downloadIconBtn}>
          <Ionicons name="download-outline" size={22} color={Colors.primaryDark} />
        </Pressable>
      </View>

      {/* Document Viewport */}
      <ScrollView
        style={styles.docViewport}
        contentContainerStyle={styles.docScrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.paperSheet, { transform: [{ scale }] }]}>
          {/* Emblem */}
          <View style={styles.emblemWrapper}>
            <GarudaEmblem size={54} />
          </View>

          {/* Official Headings */}
          <Text style={styles.docTitleMain}>WALIKOTA SEMARANG</Text>
          <Text style={styles.docSubUpper}>PROVINSI JAWA TENGAH</Text>
          <Text style={styles.docSubUpper}>PERATURAN WALIKOTA SEMARANG</Text>
          <Text style={styles.docSubUpper}>NOMOR 35 TAHUN 2017</Text>
          <Text style={[styles.docSubUpper, { marginTop: 6 }]}>TENTANG</Text>
          <Text style={styles.docTopic}>
            PEDOMAN PENGELOLAAN INFORMASI DAN DOKUMENTASI PUBLIK{'\n'}DI
            LINGKUNGAN PEMERINTAH KOTA SEMARANG
          </Text>
          <Text style={[styles.docSubUpper, { marginTop: 8 }]}>
            DENGAN RAHMAT TUHAN YANG MAHA ESA
          </Text>
          <Text style={[styles.docSubUpper, { marginTop: 8, marginBottom: 10 }]}>
            WALIKOTA SEMARANG,
          </Text>

          {/* Menimbang Section */}
          <View style={styles.clauseRow}>
            <Text style={styles.clauseLabel}>Menimbang</Text>
            <Text style={styles.clauseColon}>:</Text>
            <View style={styles.clauseBody}>
              <View style={styles.itemRow}>
                <Text style={styles.itemIndex}>a.</Text>
                <Text style={styles.itemText}>
                  bahwa dalam rangka pelaksanaan layanan informasi publik di
                  lingkungan Pemerintah Kota Semarang, perlu menyusun pedoman
                  pengelolaan informasi dan dokumentasi di Lingkungan Pemerintah
                  Kota Semarang;
                </Text>
              </View>
              <View style={styles.itemRow}>
                <Text style={styles.itemIndex}>b.</Text>
                <Text style={styles.itemText}>
                  bahwa Peraturan Walikota Semarang Nomor 26 Tahun 2012 tentang
                  Pedoman Pengelolaan Informasi dan Dokumentasi di Lingkungan
                  Pemerintah Kota Semarang sudah tidak sesuai dengan kondisi dan
                  perkembangan saat ini;
                </Text>
              </View>
              <View style={styles.itemRow}>
                <Text style={styles.itemIndex}>c.</Text>
                <Text style={styles.itemText}>
                  bahwa berdasarkan pertimbangan sebagaimana dimaksud dalam huruf
                  a dan b, dipandang perlu menetapkan Peraturan Walikota Semarang
                  tentang Pedoman Pengelolaan Informasi dan Dokumentasi Publik di
                  Lingkungan Pemerintah Kota Semarang;
                </Text>
              </View>
            </View>
          </View>

          {/* Mengingat Section */}
          <View style={[styles.clauseRow, { marginTop: 8 }]}>
            <Text style={styles.clauseLabel}>Mengingat</Text>
            <Text style={styles.clauseColon}>:</Text>
            <View style={styles.clauseBody}>
              <View style={styles.itemRow}>
                <Text style={styles.itemIndex}>1.</Text>
                <Text style={styles.itemText}>
                  Undang-Undang Nomor 16 Tahun 1950 tentang Pembentukan
                  Daerah-daerah Kota Besar dalam Lingkungan Propinsi Djawa Timur,
                  Djawa Tengah, Djawa Barat, Daerah Istimewa Jogyakarta;
                </Text>
              </View>
              <View style={styles.itemRow}>
                <Text style={styles.itemIndex}>2.</Text>
                <Text style={styles.itemText}>
                  Undang-Undang Nomor 28 Tahun 1999 tentang Penyelenggaraan Negara
                  Yang Bersih dan Bebas Korupsi, Kolusi, dan Nepotisme (Lembaran
                  Negara Republik Indonesia Tahun 1999 Nomor 75, Tambahan Lembaran
                  Negara Republik Indonesia Nomor 3851);
                </Text>
              </View>
              <View style={styles.itemRow}>
                <Text style={styles.itemIndex}>3.</Text>
                <Text style={styles.itemText}>
                  Undang-Undang Nomor 11 Tahun 2008 tentang Informasi dan Transaksi
                  Elektronik (Lembaran Negara Republik Indonesia Tahun 2008 Nomor
                  58, Tambahan Lembaran Negara Republik Indonesia Nomor 4843)
                  Sebagaimana telah diubah dengan Undang-Undang Republik Indonesia
                  Nomor 19 Tahun 2016 Tentang Perubahan Atas Undang-Undang Nomor 11
                  Tahun 2008 Tentang Informasi dan Transaksi Elektronik;
                </Text>
              </View>
              <View style={styles.itemRow}>
                <Text style={styles.itemIndex}>4.</Text>
                <Text style={styles.itemText}>
                  Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi
                  Publik (Lembaran Negara Republik Indonesia Tahun 2008 Nomor 61,
                  Tambahan Lembaran Negara Republik Indonesia Nomor 4846);
                </Text>
              </View>
            </View>
          </View>

          <Text style={styles.pageNumber}>1</Text>
        </View>
      </ScrollView>

      {/* Bottom Floating Toolbar */}
      <View
        style={[
          styles.toolbar,
          { paddingBottom: Math.max(insets.bottom, 12) },
        ]}
      >
        <View style={styles.zoomControls}>
          <Pressable
            onPress={() => setScale((s) => Math.max(0.85, Number((s - 0.1).toFixed(2))))}
            style={styles.zoomBtn}
          >
            <Ionicons name="remove" size={18} color={Colors.primaryNavy} />
          </Pressable>
          <Text style={styles.zoomText}>{Math.round(scale * 100)}%</Text>
          <Pressable
            onPress={() => setScale((s) => Math.min(1.2, Number((s + 0.1).toFixed(2))))}
            style={styles.zoomBtn}
          >
            <Ionicons name="add" size={18} color={Colors.primaryNavy} />
          </Pressable>
        </View>

        <Pressable onPress={handleDownload} style={styles.downloadBtn}>
          <Ionicons name="cloud-download-outline" size={18} color={Colors.white} />
          <Text style={styles.downloadBtnText}>Unduh PDF</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    height: 56,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFDFD',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  downloadIconBtn: {
    padding: 6,
  },
  docViewport: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  docScrollContent: {
    padding: 14,
    paddingBottom: 28,
  },
  paperSheet: {
    backgroundColor: Colors.white,
    borderRadius: 6,
    paddingHorizontal: 18,
    paddingVertical: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  emblemWrapper: {
    alignItems: 'center',
    marginBottom: 12,
  },
  docTitleMain: {
    fontFamily: SERIF_FONT,
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  docSubUpper: {
    fontFamily: SERIF_FONT,
    fontSize: 9.5,
    color: '#111827',
    textAlign: 'center',
    lineHeight: 13,
  },
  docTopic: {
    fontFamily: SERIF_FONT,
    fontSize: 9.2,
    color: '#111827',
    textAlign: 'center',
    lineHeight: 13,
    marginTop: 2,
  },
  clauseRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  clauseLabel: {
    fontFamily: SERIF_FONT,
    fontSize: 9,
    color: '#111827',
    width: 62,
  },
  clauseColon: {
    fontFamily: SERIF_FONT,
    fontSize: 9,
    color: '#111827',
    width: 10,
  },
  clauseBody: {
    flex: 1,
    gap: 5,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  itemIndex: {
    fontFamily: SERIF_FONT,
    fontSize: 8.8,
    color: '#111827',
    width: 16,
  },
  itemText: {
    flex: 1,
    fontFamily: SERIF_FONT,
    fontSize: 8.8,
    color: '#111827',
    lineHeight: 12.5,
    textAlign: 'justify',
  },
  pageNumber: {
    fontFamily: SERIF_FONT,
    fontSize: 8.5,
    color: '#475569',
    textAlign: 'right',
    marginTop: 14,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 12,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  zoomControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F1F5F9',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  zoomBtn: {
    padding: 4,
  },
  zoomText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.primaryNavy,
    minWidth: 38,
    textAlign: 'center',
  },
  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.primaryDark,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 22,
  },
  downloadBtnText: {
    color: Colors.white,
    fontSize: 13.5,
    fontWeight: '600',
  },
});
