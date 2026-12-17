import React, { useState } from 'react';
import {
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
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlueHeader } from '../components/BlueHeader';
import {
  IdentityOcrModal,
  OcrExtractedIdentity,
} from '../components/IdentityOcrModal';
import {
  OtpChannel,
  OtpVerificationModal,
} from '../components/OtpVerificationModal';
import { useAppContext } from '../context/AppContext';
import { Colors } from '../theme/colors';

const IDENTITY_TYPES = [
  'Kartu Tanda Penduduk',
  'Surat Izin Mengemudi (SIM)',
  'Paspor',
];

const STEP_META: Record<number, { title: string; subtitle: string }> = {
  1: {
    title: 'Informasi Akun',
    subtitle: 'Lengkapi data akun dasar untuk masuk aplikasi',
  },
  2: {
    title: 'Identitas Pengguna',
    subtitle: 'Lengkapi data informasi pribadi Anda',
  },
  3: {
    title: 'Alamat Domisili',
    subtitle: 'Lengkapi alamat tempat tinggal sesuai identitas',
  },
  4: {
    title: 'Keamanan & Konfirmasi',
    subtitle: 'Atur kata sandi untuk menyelesaikan pendaftaran',
  },
};

export default function RegisterScreen() {
  const insets = useSafeAreaInsets();
  const { registration, updateRegistration, setUserName } = useAppContext();

  // Default to Step 2 ("Identitas Pengguna") to immediately showcase the design screen,
  // while supporting full navigation across Langkah 1 - 4.
  const [step, setStep] = useState<number>(2);
  const [identityPickerOpen, setIdentityPickerOpen] = useState(false);
  const [ocrModalOpen, setOcrModalOpen] = useState(false);
  const [ocrApplied, setOcrApplied] = useState(false);
  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [verifiedInfo, setVerifiedInfo] = useState<{
    channel: OtpChannel;
    target: string;
  } | null>(null);

  const meta = STEP_META[step];

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    } else {
      router.back();
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep((prev) => prev + 1);
    } else {
      setOtpModalOpen(true);
    }
  };

  const handleOtpVerified = (channel: OtpChannel, target: string) => {
    setOtpModalOpen(false);
    setVerifiedInfo({ channel, target });
  };

  const handleCompleteRegistration = () => {
    setVerifiedInfo(null);
    setUserName(registration.fullName.trim() || 'Test Update');
    router.replace('/dashboard');
  };

  const handleApplyOcr = (data: OcrExtractedIdentity) => {
    updateRegistration({
      identityType: data.identityType,
      identityNumber: data.identityNumber,
      gender: data.gender,
      occupation: data.occupation,
      birthPlace: data.birthPlace,
      fullName: data.fullName || registration.fullName,
      address: data.address || registration.address,
    });
    setOcrApplied(true);
    setOcrModalOpen(false);
  };

  const renderLabel = (text: string, required = true) => (
    <Text style={styles.fieldLabel}>
      {text}
      {required && <Text style={styles.requiredMark}> *</Text>}
    </Text>
  );

  return (
    <View style={styles.container}>
      <BlueHeader>
        {/* Top Navigation Row */}
        <View style={styles.headerTopRow}>
          <Pressable onPress={() => router.back()} style={styles.backSquareBtn}>
            <Ionicons name="chevron-back" size={20} color={Colors.primaryNavy} />
          </Pressable>
          <Text style={styles.headerTitle}>Pendaftaran</Text>
        </View>

        {/* Step Heading */}
        <Text style={styles.stepTitle}>{meta.title}</Text>
        <Text style={styles.stepSubtitle}>{meta.subtitle}</Text>

        {/* Step Progress Bar */}
        <View style={styles.progressRow}>
          <View style={styles.progressBars}>
            {[1, 2, 3, 4].map((idx) => {
              const isActive = idx === step;
              return (
                <Pressable
                  key={idx}
                  onPress={() => setStep(idx)}
                  hitSlop={6}
                  style={[
                    styles.progressSegment,
                    isActive
                      ? styles.progressSegmentActive
                      : styles.progressSegmentInactive,
                  ]}
                />
              );
            })}
          </View>
          <Text style={styles.progressCount}>Langkah {step} / 4</Text>
        </View>
      </BlueHeader>

      {/* Main White Curved Sheet */}
      <KeyboardAvoidingView
        style={styles.sheetWrapper}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.dragHandle} />

        <ScrollView
          contentContainerStyle={styles.formScroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {step === 1 && (
            <>
              {renderLabel('Nama Lengkap')}
              <TextInput
                style={styles.input}
                placeholder="Lengkapi Nama Lengkap Anda"
                placeholderTextColor={Colors.textPlaceholder}
                value={registration.fullName}
                onChangeText={(fullName) => updateRegistration({ fullName })}
              />

              {renderLabel('Alamat Email')}
              <TextInput
                style={styles.input}
                placeholder="contoh@email.go.id"
                placeholderTextColor={Colors.textPlaceholder}
                value={registration.email}
                onChangeText={(email) => updateRegistration({ email })}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              {renderLabel('Nomor Telepon / WhatsApp')}
              <TextInput
                style={styles.input}
                placeholder="08xxxxxxxxxx"
                placeholderTextColor={Colors.textPlaceholder}
                value={registration.phone}
                onChangeText={(phone) => updateRegistration({ phone })}
                keyboardType="phone-pad"
              />

              {renderLabel('Username')}
              <TextInput
                style={styles.input}
                placeholder="Buat Username Akun"
                placeholderTextColor={Colors.textPlaceholder}
                value={registration.username}
                onChangeText={(username) => updateRegistration({ username })}
                autoCapitalize="none"
              />
            </>
          )}

          {step === 2 && (
            <>
              <View style={styles.ocrBanner}>
                <View style={styles.ocrIconBox}>
                  <Ionicons
                    name="scan-outline"
                    size={22}
                    color={Colors.primaryDark}
                  />
                </View>
                <View style={styles.ocrTextCol}>
                  <Text style={styles.ocrBannerTitle}>
                    Pindai Identitas (OCR)
                  </Text>
                  <Text style={styles.ocrBannerSub}>
                    Foto KTP/SIM/Paspor untuk isi data otomatis
                  </Text>
                </View>
                <Pressable
                  onPress={() => setOcrModalOpen(true)}
                  style={({ pressed }) => [
                    styles.ocrScanBtn,
                    pressed && { opacity: 0.9 },
                  ]}
                >
                  <Text style={styles.ocrScanBtnText}>Scan</Text>
                </Pressable>
              </View>

              {ocrApplied && (
                <View style={styles.ocrAppliedPill}>
                  <Ionicons
                    name="checkmark-circle"
                    size={15}
                    color={Colors.statusApproved}
                  />
                  <Text style={styles.ocrAppliedText}>
                    Data berhasil diisi otomatis dari hasil pindaian OCR
                  </Text>
                </View>
              )}

              {renderLabel('Tipe Identitas')}
              <Pressable
                onPress={() => setIdentityPickerOpen(true)}
                style={styles.selectBox}
              >
                <Text style={styles.selectText}>
                  {registration.identityType}
                </Text>
                <Ionicons name="caret-down" size={14} color="#475569" />
              </Pressable>

              {renderLabel('No. Identitas')}
              <View style={styles.counterInputBox}>
                <TextInput
                  style={styles.counterInput}
                  placeholder="Lengkapi Nomor identitas"
                  placeholderTextColor={Colors.textPlaceholder}
                  value={registration.identityNumber}
                  onChangeText={(val) =>
                    updateRegistration({
                      identityNumber: val.replace(/[^0-9]/g, '').slice(0, 16),
                    })
                  }
                  keyboardType="number-pad"
                  maxLength={16}
                />
                <Text style={styles.counterText}>
                  {registration.identityNumber.length} / 16
                </Text>
              </View>

              {renderLabel('Jenis Kelamin')}
              <View style={styles.radioRow}>
                {(['Laki-Laki', 'Perempuan'] as const).map((option) => {
                  const selected = registration.gender === option;
                  return (
                    <Pressable
                      key={option}
                      onPress={() => updateRegistration({ gender: option })}
                      style={styles.radioItem}
                    >
                      <View
                        style={[
                          styles.radioOuter,
                          selected && styles.radioOuterSelected,
                        ]}
                      >
                        {selected && <View style={styles.radioInner} />}
                      </View>
                      <Text style={styles.radioLabel}>{option}</Text>
                    </Pressable>
                  );
                })}
              </View>

              {renderLabel('Pekerjaan')}
              <TextInput
                style={styles.input}
                placeholder="Lengkapi Pekerjaan anda"
                placeholderTextColor={Colors.textPlaceholder}
                value={registration.occupation}
                onChangeText={(occupation) => updateRegistration({ occupation })}
              />

              {renderLabel('Tempat Lahir (Kota)')}
              <TextInput
                style={styles.input}
                placeholder="Lengkapi Tempat Lahir"
                placeholderTextColor={Colors.textPlaceholder}
                value={registration.birthPlace}
                onChangeText={(birthPlace) => updateRegistration({ birthPlace })}
              />
            </>
          )}

          {step === 3 && (
            <>
              {renderLabel('Alamat Lengkap')}
              <TextInput
                style={[styles.input, styles.multilineInput]}
                placeholder="Masukkan alamat sesuai KTP"
                placeholderTextColor={Colors.textPlaceholder}
                value={registration.address}
                onChangeText={(address) => updateRegistration({ address })}
                multiline
              />

              {renderLabel('Kabupaten / Kota')}
              <TextInput
                style={styles.input}
                placeholder="Contoh: Kota Semarang"
                placeholderTextColor={Colors.textPlaceholder}
                value={registration.city}
                onChangeText={(city) => updateRegistration({ city })}
              />
            </>
          )}

          {step === 4 && (
            <>
              {renderLabel('Kata Sandi Baru')}
              <TextInput
                style={styles.input}
                placeholder="Minimal 8 karakter"
                placeholderTextColor={Colors.textPlaceholder}
                value={registration.password}
                onChangeText={(password) => updateRegistration({ password })}
                secureTextEntry
              />

              <View style={styles.summaryBox}>
                <Text style={styles.summaryTitle}>Ringkasan Pendaftaran</Text>
                <Text style={styles.summaryItem}>
                  Nama: {registration.fullName || '-'}
                </Text>
                <Text style={styles.summaryItem}>
                  Email: {registration.email || '-'}
                </Text>
                <Text style={styles.summaryItem}>
                  No. HP: {registration.phone || '-'}
                </Text>
                <Text style={styles.summaryItem}>
                  Identitas: {registration.identityType} (
                  {registration.identityNumber || 'Belum diisi'})
                </Text>
                <Text style={styles.summaryItem}>
                  Jenis Kelamin: {registration.gender}
                </Text>
                <Text style={styles.summaryItem}>
                  Pekerjaan: {registration.occupation || '-'}
                </Text>
                <Text style={styles.summaryItem}>
                  Kota Domisili: {registration.city || '-'}
                </Text>
              </View>
            </>
          )}
        </ScrollView>

        {/* Bottom Sticky Footer */}
        <View
          style={[
            styles.bottomBar,
            { paddingBottom: Math.max(insets.bottom, 14) },
          ]}
        >
          <Pressable onPress={handleBack} style={styles.bottomBackBtn}>
            <Ionicons name="chevron-back" size={20} color="#334155" />
          </Pressable>

          <Pressable
            onPress={handleNext}
            style={({ pressed }) => [
              styles.nextBtn,
              pressed && { opacity: 0.9 },
            ]}
          >
            <Text style={styles.nextBtnText}>
              {step === 4 ? 'Daftar Sekarang' : 'Selanjutnya'}
            </Text>
            <Ionicons
              name={step === 4 ? 'checkmark' : 'arrow-forward'}
              size={18}
              color={Colors.white}
            />
          </Pressable>
        </View>
      </KeyboardAvoidingView>

      {/* Identity Type Modal */}
      <Modal
        visible={identityPickerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIdentityPickerOpen(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setIdentityPickerOpen(false)}
        >
          <View style={styles.pickerCard}>
            <Text style={styles.pickerTitle}>Pilih Tipe Identitas</Text>
            {IDENTITY_TYPES.map((type) => {
              const active = registration.identityType === type;
              return (
                <Pressable
                  key={type}
                  onPress={() => {
                    updateRegistration({ identityType: type });
                    setIdentityPickerOpen(false);
                  }}
                  style={[styles.pickerOption, active && styles.pickerOptionActive]}
                >
                  <Text
                    style={[
                      styles.pickerOptionText,
                      active && styles.pickerOptionTextActive,
                    ]}
                  >
                    {type}
                  </Text>
                  {active && (
                    <Ionicons
                      name="checkmark-circle"
                      size={20}
                      color={Colors.primaryDark}
                    />
                  )}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>

      {/* OCR Identity Scanner Modal */}
      <IdentityOcrModal
        visible={ocrModalOpen}
        currentType={registration.identityType}
        onClose={() => setOcrModalOpen(false)}
        onApply={handleApplyOcr}
      />

      {/* OTP Verification Modal (Email / SMS) */}
      <OtpVerificationModal
        visible={otpModalOpen}
        title="Verifikasi Pendaftaran Akun"
        subtitle="Pilih pengiriman kode verifikasi melalui Email atau SMS untuk mengaktifkan akun Anda."
        defaultEmail={registration.email}
        defaultPhone={registration.phone}
        allowTargetEdit
        onClose={() => setOtpModalOpen(false)}
        onVerified={handleOtpVerified}
      />

      {/* Registration Verified Success Modal */}
      <Modal
        visible={verifiedInfo !== null}
        transparent
        animationType="fade"
        onRequestClose={handleCompleteRegistration}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.successCard}>
            <Ionicons
              name="checkmark-circle"
              size={52}
              color={Colors.statusApproved}
            />
            <Text style={styles.successTitle}>Akun Berhasil Diverifikasi</Text>
            <Text style={styles.successDesc}>
              Pendaftaran akun atas nama{' '}
              <Text style={styles.successBold}>
                {registration.fullName || 'Test Update'}
              </Text>{' '}
              telah terverifikasi melalui{' '}
              {verifiedInfo?.channel === 'email' ? 'Email' : 'SMS'} (
              {verifiedInfo?.target}).
            </Text>
            <Pressable
              onPress={handleCompleteRegistration}
              style={styles.successBtn}
            >
              <Text style={styles.successBtnText}>Masuk ke Dashboard</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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
    marginBottom: 22,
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
  stepTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 4,
  },
  stepSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 16,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressBars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  progressSegment: {
    height: 4,
    borderRadius: 2,
  },
  progressSegmentActive: {
    width: 56,
    backgroundColor: Colors.white,
  },
  progressSegmentInactive: {
    width: 18,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  progressCount: {
    fontSize: 12.5,
    fontWeight: '500',
    color: Colors.white,
  },
  sheetWrapper: {
    flex: 1,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -24,
    paddingTop: 10,
  },
  dragHandle: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CBD5E1',
    alignSelf: 'center',
    marginBottom: 14,
  },
  formScroll: {
    paddingHorizontal: 22,
    paddingBottom: 24,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 8,
    marginTop: 14,
  },
  requiredMark: {
    color: Colors.danger,
  },
  selectBox: {
    height: 50,
    borderWidth: 1,
    borderColor: '#64748B',
    borderRadius: 10,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
  },
  selectText: {
    fontSize: 14,
    color: Colors.textPrimary,
  },
  counterInputBox: {
    height: 50,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
  },
  counterInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
    height: '100%',
  },
  counterText: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginLeft: 8,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14,
    color: Colors.textPrimary,
    backgroundColor: Colors.white,
  },
  multilineInput: {
    height: 90,
    paddingTop: 12,
    textAlignVertical: 'top',
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 44,
    paddingVertical: 6,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.8,
    borderColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderColor: '#4338CA',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4338CA',
  },
  radioLabel: {
    fontSize: 14,
    color: Colors.textPrimary,
  },
  summaryBox: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    backgroundColor: Colors.surfaceLight,
    gap: 6,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primaryNavy,
    marginBottom: 4,
  },
  summaryItem: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 22,
    paddingTop: 12,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  bottomBackBtn: {
    width: 46,
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  nextBtn: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.primaryDark,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  nextBtnText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    padding: 24,
  },
  pickerCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 18,
    gap: 8,
  },
  pickerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primaryNavy,
    marginBottom: 6,
  },
  pickerOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
  },
  pickerOptionActive: {
    backgroundColor: Colors.tabActiveBg,
  },
  pickerOptionText: {
    fontSize: 14,
    color: Colors.textPrimary,
  },
  pickerOptionTextActive: {
    fontWeight: '700',
    color: Colors.primaryNavy,
  },
  successCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  successTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primaryNavy,
    textAlign: 'center',
  },
  successDesc: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  successBold: {
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  successBtn: {
    width: '100%',
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  successBtnText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '600',
  },
  ocrBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 12,
    padding: 12,
    marginTop: 6,
    marginBottom: 4,
  },
  ocrIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: Colors.tabActiveBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ocrTextCol: {
    flex: 1,
  },
  ocrBannerTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.primaryNavy,
  },
  ocrBannerSub: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  ocrScanBtn: {
    backgroundColor: Colors.primaryDark,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
  },
  ocrScanBtnText: {
    color: Colors.white,
    fontSize: 12.5,
    fontWeight: '600',
  },
  ocrAppliedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.statusApprovedBg,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginTop: 6,
  },
  ocrAppliedText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.statusApproved,
    flex: 1,
  },
});
