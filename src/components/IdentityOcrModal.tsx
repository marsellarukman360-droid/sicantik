import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';

export interface OcrExtractedIdentity {
  identityType: string;
  identityNumber: string;
  gender: 'Laki-Laki' | 'Perempuan';
  occupation: string;
  birthPlace: string;
  fullName: string;
  address: string;
}

interface IdentityOcrModalProps {
  visible: boolean;
  currentType: string;
  onClose: () => void;
  onApply: (data: OcrExtractedIdentity) => void;
}

function buildSimulatedOcrData(identityType: string): OcrExtractedIdentity {
  if (identityType === 'Paspor') {
    return {
      identityType: 'Paspor',
      identityNumber: 'C849201735102948',
      gender: 'Laki-Laki',
      occupation: 'Karyawan Swasta',
      birthPlace: 'Jakarta',
      fullName: 'Budi Santoso',
      address: 'Jl. Pemuda No. 148, Kota Semarang',
    };
  }
  if (identityType === 'Surat Izin Mengemudi (SIM)') {
    return {
      identityType: 'Surat Izin Mengemudi (SIM)',
      identityNumber: '9408153374010003',
      gender: 'Laki-Laki',
      occupation: 'Wiraswasta',
      birthPlace: 'Semarang',
      fullName: 'Budi Santoso',
      address: 'Jl. Pandanaran No. 52, Kota Semarang',
    };
  }
  return {
    identityType: 'Kartu Tanda Penduduk',
    identityNumber: '3374011508940003',
    gender: 'Laki-Laki',
    occupation: 'Wiraswasta',
    birthPlace: 'Semarang',
    fullName: 'Budi Santoso',
    address: 'Jl. Pemuda No. 148, Kota Semarang',
  };
}

export function IdentityOcrModal({
  visible,
  currentType,
  onClose,
  onApply,
}: IdentityOcrModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      {visible ? (
        <IdentityOcrContent
          currentType={currentType}
          onClose={onClose}
          onApply={onApply}
        />
      ) : null}
    </Modal>
  );
}

function IdentityOcrContent({
  currentType,
  onClose,
  onApply,
}: Omit<IdentityOcrModalProps, 'visible'>) {
  const [stage, setStage] = useState<'pick' | 'scanning' | 'review'>('pick');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [isSampleCard, setIsSampleCard] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [extracted, setExtracted] = useState<OcrExtractedIdentity>(() =>
    buildSimulatedOcrData(currentType)
  );

  const [scanAnim] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (stage !== 'scanning') return;

    scanAnim.setValue(0);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(scanAnim, {
          toValue: 0,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();

    const timer = setTimeout(() => {
      loop.stop();
      setStage('review');
    }, 1500);

    return () => {
      loop.stop();
      clearTimeout(timer);
    };
  }, [stage, scanAnim]);

  const startScan = (uri: string | null, sample: boolean) => {
    setErrorMsg('');
    setImageUri(uri);
    setIsSampleCard(sample);
    setExtracted(buildSimulatedOcrData(currentType));
    setStage('scanning');
  };

  const handleCaptureCamera = async () => {
    try {
      setErrorMsg('');
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        setErrorMsg(
          'Izin kamera diperlukan untuk memotret dokumen. Anda juga dapat memilih foto dari galeri atau contoh KTP.'
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [16, 10],
        quality: 0.85,
      });

      if (!result.canceled && result.assets[0]?.uri) {
        startScan(result.assets[0].uri, false);
      }
    } catch {
      setErrorMsg(
        'Kamera tidak tersedia pada perangkat ini. Silakan pilih dari galeri atau gunakan contoh KTP.'
      );
    }
  };

  const handlePickGallery = async () => {
    try {
      setErrorMsg('');
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [16, 10],
        quality: 0.85,
      });

      if (!result.canceled && result.assets[0]?.uri) {
        startScan(result.assets[0].uri, false);
      }
    } catch {
      setErrorMsg('Gagal membuka galeri perangkat.');
    }
  };

  const scanTranslateY = scanAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [8, 138],
  });

  const renderPreviewFrame = (showLaser: boolean) => (
    <View style={styles.previewFrame}>
      {imageUri && !isSampleCard ? (
        <Image source={{ uri: imageUri }} style={styles.previewImage} />
      ) : (
        <View style={styles.sampleKtpCard}>
          <Text style={styles.sampleKtpHeader}>
            PROVINSI JAWA TENGAH • KOTA SEMARANG
          </Text>
          <View style={styles.sampleKtpBody}>
            <View style={styles.sampleKtpLines}>
              <Text style={styles.sampleKtpNik}>
                NIK : {extracted.identityNumber}
              </Text>
              <Text style={styles.sampleKtpText}>
                Nama : {extracted.fullName.toUpperCase()}
              </Text>
              <Text style={styles.sampleKtpText}>
                Tempat Lahir : {extracted.birthPlace.toUpperCase()}
              </Text>
              <Text style={styles.sampleKtpText}>
                Jenis Kelamin : {extracted.gender.toUpperCase()}
              </Text>
              <Text style={styles.sampleKtpText}>
                Pekerjaan : {extracted.occupation.toUpperCase()}
              </Text>
            </View>
            <View style={styles.samplePhotoBox}>
              <Ionicons name="person" size={28} color="#94A3B8" />
            </View>
          </View>
        </View>
      )}

      {showLaser && (
        <Animated.View
          style={[
            styles.scanLaser,
            { transform: [{ translateY: scanTranslateY }] },
          ]}
        />
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.backdrop}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.sheet}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTitleWrap}>
            <Text style={styles.title}>Pindai Identitas (OCR)</Text>
            <Text style={styles.subtitle}>
              Ekstrak otomatis data {currentType} ke formulir pendaftaran
            </Text>
          </View>
          <Pressable onPress={onClose} hitSlop={8}>
            <Ionicons name="close" size={22} color={Colors.textSecondary} />
          </Pressable>
        </View>

        {stage === 'pick' && (
          <View style={styles.pickBody}>
            <View style={styles.guideBox}>
              <Ionicons
                name="scan-outline"
                size={28}
                color={Colors.primaryDark}
              />
              <Text style={styles.guideText}>
                Pastikan seluruh kartu identitas terlihat jelas, terang, dan tidak
                terpotong agar hasil pembacaan OCR maksimal.
              </Text>
            </View>

            <Pressable onPress={handleCaptureCamera} style={styles.optionBtn}>
              <View style={styles.optionIcon}>
                <Ionicons
                  name="camera-outline"
                  size={22}
                  color={Colors.primaryDark}
                />
              </View>
              <View style={styles.optionTextCol}>
                <Text style={styles.optionTitle}>Ambil Foto (Kamera)</Text>
                <Text style={styles.optionDesc}>
                  Foto langsung KTP / SIM / Paspor Anda
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={Colors.textMuted}
              />
            </Pressable>

            <Pressable onPress={handlePickGallery} style={styles.optionBtn}>
              <View style={styles.optionIcon}>
                <Ionicons
                  name="images-outline"
                  size={22}
                  color={Colors.primaryDark}
                />
              </View>
              <View style={styles.optionTextCol}>
                <Text style={styles.optionTitle}>Pilih dari Galeri</Text>
                <Text style={styles.optionDesc}>
                  Unggah gambar dokumen yang sudah tersimpan
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={Colors.textMuted}
              />
            </Pressable>

            <Pressable
              onPress={() => startScan(null, true)}
              style={[styles.optionBtn, styles.sampleOptionBtn]}
            >
              <View style={styles.optionIcon}>
                <Ionicons
                  name="card-outline"
                  size={22}
                  color={Colors.accentCyan}
                />
              </View>
              <View style={styles.optionTextCol}>
                <Text style={styles.optionTitle}>
                  Simulasi Scan Contoh e-KTP
                </Text>
                <Text style={styles.optionDesc}>
                  Uji alur OCR langsung tanpa menyiapkan foto kartu
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={Colors.textMuted}
              />
            </Pressable>

            {errorMsg.length > 0 && (
              <Text style={styles.errorText}>{errorMsg}</Text>
            )}
          </View>
        )}

        {stage === 'scanning' && (
          <View style={styles.scanningBody}>
            {renderPreviewFrame(true)}
            <ActivityIndicator size="large" color={Colors.primaryDark} />
            <Text style={styles.scanningTitle}>
              Memindai Dokumen dengan OCR...
            </Text>
            <Text style={styles.scanningSub}>
              Mendeteksi No. Identitas, Jenis Kelamin, Pekerjaan, dan Tempat Lahir
            </Text>
          </View>
        )}

        {stage === 'review' && (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.reviewBody}
          >
            {renderPreviewFrame(false)}

            <View style={styles.resultHeaderRow}>
              <View style={styles.accuracyBadge}>
                <Ionicons
                  name="checkmark-circle"
                  size={15}
                  color={Colors.statusApproved}
                />
                <Text style={styles.accuracyText}>
                  Data OCR Berhasil Diekstrak
                </Text>
              </View>
              <Pressable onPress={() => setStage('pick')}>
                <Text style={styles.rescanLink}>Pindai Ulang</Text>
              </Pressable>
            </View>

            <Text style={styles.fieldLabel}>No. Identitas (NIK / Nomor)</Text>
            <TextInput
              style={styles.input}
              value={extracted.identityNumber}
              onChangeText={(val) =>
                setExtracted((prev) => ({
                  ...prev,
                  identityNumber: val.replace(/[^0-9A-Za-z]/g, '').slice(0, 16),
                }))
              }
              maxLength={16}
            />

            <Text style={styles.fieldLabel}>Nama Lengkap</Text>
            <TextInput
              style={styles.input}
              value={extracted.fullName}
              onChangeText={(fullName) =>
                setExtracted((prev) => ({ ...prev, fullName }))
              }
            />

            <Text style={styles.fieldLabel}>Jenis Kelamin</Text>
            <View style={styles.genderRow}>
              {(['Laki-Laki', 'Perempuan'] as const).map((opt) => {
                const active = extracted.gender === opt;
                return (
                  <Pressable
                    key={opt}
                    onPress={() =>
                      setExtracted((prev) => ({ ...prev, gender: opt }))
                    }
                    style={[
                      styles.genderChip,
                      active && styles.genderChipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.genderChipText,
                        active && styles.genderChipTextActive,
                      ]}
                    >
                      {opt}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.fieldLabel}>Pekerjaan</Text>
            <TextInput
              style={styles.input}
              value={extracted.occupation}
              onChangeText={(occupation) =>
                setExtracted((prev) => ({ ...prev, occupation }))
              }
            />

            <Text style={styles.fieldLabel}>Tempat Lahir (Kota)</Text>
            <TextInput
              style={styles.input}
              value={extracted.birthPlace}
              onChangeText={(birthPlace) =>
                setExtracted((prev) => ({ ...prev, birthPlace }))
              }
            />

            <Pressable
              onPress={() => onApply(extracted)}
              style={({ pressed }) => [
                styles.applyBtn,
                pressed && { opacity: 0.9 },
              ]}
            >
              <Ionicons
                name="checkmark-done"
                size={18}
                color={Colors.white}
              />
              <Text style={styles.applyBtnText}>Terapkan ke Formulir</Text>
            </Pressable>
          </ScrollView>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
  },
  headerTitleWrap: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.primaryNavy,
  },
  subtitle: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  pickBody: {
    gap: 10,
    paddingBottom: 12,
  },
  guideBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 4,
  },
  guideText: {
    flex: 1,
    fontSize: 12.5,
    color: Colors.primaryNavy,
    lineHeight: 18,
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 14,
    backgroundColor: Colors.white,
  },
  sampleOptionBtn: {
    borderColor: '#BAE6FD',
    backgroundColor: '#F0F9FF',
  },
  optionIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.tabActiveBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionTextCol: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  optionDesc: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  errorText: {
    fontSize: 12.5,
    color: Colors.danger,
    marginTop: 4,
  },
  scanningBody: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: 16,
  },
  scanningTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: Colors.primaryNavy,
  },
  scanningSub: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
  previewFrame: {
    width: '100%',
    height: 156,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#E2E8F0',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  sampleKtpCard: {
    flex: 1,
    backgroundColor: '#E0F2FE',
    padding: 14,
    justifyContent: 'space-between',
  },
  sampleKtpHeader: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.primaryNavy,
    textAlign: 'center',
    letterSpacing: 0.4,
  },
  sampleKtpBody: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  sampleKtpLines: {
    flex: 1,
    gap: 3,
  },
  sampleKtpNik: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 2,
  },
  sampleKtpText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#1E293B',
  },
  samplePhotoBox: {
    width: 58,
    height: 74,
    borderRadius: 8,
    backgroundColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanLaser: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#0EA5E9',
    shadowColor: '#0EA5E9',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 8,
    elevation: 4,
  },
  reviewBody: {
    paddingBottom: 16,
    gap: 8,
  },
  resultHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  accuracyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.statusApprovedBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  accuracyText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.statusApproved,
  },
  rescanLink: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.accentCyan,
  },
  fieldLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginTop: 4,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: Colors.borderInput,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 14,
    color: Colors.textPrimary,
    backgroundColor: Colors.white,
  },
  genderRow: {
    flexDirection: 'row',
    gap: 10,
  },
  genderChip: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.borderInput,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8FAFC',
  },
  genderChipActive: {
    backgroundColor: Colors.tabActiveBg,
    borderColor: Colors.primaryDark,
  },
  genderChipText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  genderChipTextActive: {
    color: Colors.primaryNavy,
    fontWeight: '700',
  },
  applyBtn: {
    marginTop: 12,
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.primaryDark,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  applyBtnText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '600',
  },
});
