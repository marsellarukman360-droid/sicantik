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
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  OtpChannel,
  OtpVerificationModal,
} from '../components/OtpVerificationModal';
import { SicantikLogo } from '../components/SicantikLogo';
import { useAppContext } from '../context/AppContext';
import { Colors } from '../theme/colors';

export default function LoginScreen() {
  const { setUserName, registration, updateRegistration } = useAppContext();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotOtpVisible, setForgotOtpVisible] = useState(false);
  const [resetModalVisible, setResetModalVisible] = useState(false);
  const [verifiedResetInfo, setVerifiedResetInfo] = useState<{
    channel: OtpChannel;
    target: string;
  } | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [resetError, setResetError] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);
  const [biometricModalVisible, setBiometricModalVisible] = useState(false);

  const handleLogin = () => {
    const trimmed = username.trim();
    if (trimmed.length > 0) {
      setUserName(trimmed);
    } else {
      setUserName('Test Update');
    }
    router.replace('/dashboard');
  };

  const handleBiometricSuccess = () => {
    setBiometricModalVisible(false);
    setUserName('Test Update');
    router.replace('/dashboard');
  };

  const handleOpenForgotPassword = () => {
    setResetError('');
    setNewPassword('');
    setConfirmPassword('');
    setResetSuccess(false);
    setForgotOtpVisible(true);
  };

  const handleForgotOtpVerified = (channel: OtpChannel, target: string) => {
    setForgotOtpVisible(false);
    setVerifiedResetInfo({ channel, target });
    setResetError('');
    setResetSuccess(false);
    setResetModalVisible(true);
  };

  const handleSaveNewPassword = () => {
    if (newPassword.length < 6) {
      setResetError('Kata sandi baru minimal 6 karakter.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setResetError('Konfirmasi kata sandi tidak cocok.');
      return;
    }
    setResetError('');
    updateRegistration({ password: newPassword });
    setResetSuccess(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Logo Header */}
          <View style={styles.logoWrapper}>
            <SicantikLogo />
          </View>

          {/* Welcome Heading */}
          <View style={styles.greetingBlock}>
            <Text style={styles.greetingPrimary}>Selamat Datang</Text>
            <Text style={styles.greetingAccent}>Kembali....</Text>
          </View>

          {/* Login Form */}
          <View style={styles.formBlock}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              style={styles.input}
              placeholder="Inputkan Username"
              placeholderTextColor={Colors.textPlaceholder}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
            />

            <Text style={[styles.label, styles.labelSpacing]}>Kata Sandi</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Inputkan Kata Sandi"
                placeholderTextColor={Colors.textPlaceholder}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <Pressable
                onPress={() => setShowPassword((prev) => !prev)}
                hitSlop={10}
                style={styles.eyeButton}
              >
                <Ionicons
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color="#334155"
                />
              </Pressable>
            </View>

            <Pressable
              onPress={handleOpenForgotPassword}
              style={styles.forgotWrapper}
            >
              <Text style={styles.forgotText}>Lupa Kata Sandi ?</Text>
            </Pressable>

            {/* Primary Login Button */}
            <Pressable
              onPress={handleLogin}
              style={({ pressed }) => [
                styles.loginButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.loginButtonText}>Masuk</Text>
            </Pressable>

            {/* Register Link */}
            <View style={styles.registerRow}>
              <Text style={styles.registerPrompt}>Tidak memiliki akun ? </Text>
              <Pressable onPress={() => router.push('/register')}>
                <Text style={styles.registerLink}>Daftar disini</Text>
              </Pressable>
            </View>

            {/* Biometric Divider */}
            <Pressable
              onPress={() => setBiometricModalVisible(true)}
              style={styles.biometricRow}
            >
              <View style={styles.dividerLine} />
              <Text style={styles.biometricText}>Masuk Dengan Biometrik</Text>
              <View style={styles.dividerLine} />
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Forgot Password Step 1 & 2: OTP Verification (Email / SMS) */}
      <OtpVerificationModal
        visible={forgotOtpVisible}
        title="Lupa Kata Sandi"
        subtitle="Pilih pengiriman kode verifikasi via Email atau SMS untuk mengatur ulang kata sandi Anda."
        defaultEmail={registration.email}
        defaultPhone={registration.phone}
        allowTargetEdit
        onClose={() => setForgotOtpVisible(false)}
        onVerified={handleForgotOtpVerified}
      />

      {/* Forgot Password Step 3: Set New Password Modal */}
      <Modal
        visible={resetModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setResetModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Atur Ulang Kata Sandi</Text>
              <Pressable onPress={() => setResetModalVisible(false)}>
                <Ionicons name="close" size={22} color={Colors.textSecondary} />
              </Pressable>
            </View>
            {resetSuccess ? (
              <View style={styles.modalSuccessBox}>
                <Ionicons
                  name="checkmark-circle"
                  size={46}
                  color={Colors.statusApproved}
                />
                <Text style={styles.modalSuccessTitle}>
                  Kata Sandi Berhasil Diperbarui
                </Text>
                <Text style={[styles.modalDesc, { textAlign: 'center', marginBottom: 4 }]}>
                  Verifikasi via{' '}
                  {verifiedResetInfo?.channel === 'email' ? 'Email' : 'SMS'} (
                  {verifiedResetInfo?.target}) berhasil. Silakan masuk dengan
                  kata sandi baru Anda.
                </Text>
                <Pressable
                  onPress={() => setResetModalVisible(false)}
                  style={[styles.modalPrimaryBtn, { width: '100%' }]}
                >
                  <Text style={styles.modalPrimaryBtnText}>
                    Kembali ke Login
                  </Text>
                </Pressable>
              </View>
            ) : (
              <>
                <Text style={styles.modalDesc}>
                  Kode verifikasi berhasil dikonfirmasi melalui{' '}
                  {verifiedResetInfo?.channel === 'email' ? 'Email' : 'SMS'}.
                  Masukkan kata sandi baru Anda.
                </Text>

                <Text style={styles.label}>Kata Sandi Baru</Text>
                <View style={styles.passwordContainer}>
                  <TextInput
                    style={styles.passwordInput}
                    placeholder="Minimal 6 karakter"
                    placeholderTextColor={Colors.textPlaceholder}
                    value={newPassword}
                    onChangeText={(val) => {
                      setResetError('');
                      setNewPassword(val);
                    }}
                    secureTextEntry={!showNewPassword}
                    autoCapitalize="none"
                  />
                  <Pressable
                    onPress={() => setShowNewPassword((prev) => !prev)}
                    hitSlop={10}
                    style={styles.eyeButton}
                  >
                    <Ionicons
                      name={showNewPassword ? 'eye-outline' : 'eye-off-outline'}
                      size={20}
                      color="#334155"
                    />
                  </Pressable>
                </View>

                <Text style={[styles.label, { marginTop: 12 }]}>
                  Konfirmasi Kata Sandi Baru
                </Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ulangi Kata Sandi Baru"
                  placeholderTextColor={Colors.textPlaceholder}
                  value={confirmPassword}
                  onChangeText={(val) => {
                    setResetError('');
                    setConfirmPassword(val);
                  }}
                  secureTextEntry={!showNewPassword}
                  autoCapitalize="none"
                />

                {resetError.length > 0 && (
                  <Text style={styles.resetErrorText}>{resetError}</Text>
                )}

                <Pressable
                  onPress={handleSaveNewPassword}
                  style={[styles.modalPrimaryBtn, { marginTop: 16 }]}
                >
                  <Text style={styles.modalPrimaryBtnText}>
                    Simpan Kata Sandi
                  </Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Biometric Simulation Modal */}
      <Modal
        visible={biometricModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setBiometricModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.biometricModalBody}>
              <View style={styles.biometricIconCircle}>
                <Ionicons
                  name="finger-print-outline"
                  size={48}
                  color={Colors.primaryDark}
                />
              </View>
              <Text style={styles.modalTitle}>Autentikasi Biometrik</Text>
              <Text style={[styles.modalDesc, { textAlign: 'center' }]}>
                Sentuh sensor sidik jari atau verifikasi biometrik perangkat untuk
                masuk sebagai Test Update.
              </Text>
              <View style={styles.biometricActions}>
                <Pressable
                  onPress={() => setBiometricModalVisible(false)}
                  style={styles.modalSecondaryBtn}
                >
                  <Text style={styles.modalSecondaryBtnText}>Batal</Text>
                </Pressable>
                <Pressable
                  onPress={handleBiometricSuccess}
                  style={[styles.modalPrimaryBtn, { flex: 1 }]}
                >
                  <Text style={styles.modalPrimaryBtnText}>Verifikasi</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 26,
    paddingTop: 48,
    paddingBottom: 32,
  },
  logoWrapper: {
    alignItems: 'center',
    marginBottom: 42,
  },
  greetingBlock: {
    marginBottom: 30,
  },
  greetingPrimary: {
    fontSize: 25,
    fontWeight: '700',
    color: Colors.primaryNavy,
    lineHeight: 32,
  },
  greetingAccent: {
    fontSize: 25,
    fontWeight: '700',
    color: Colors.accentCyan,
    lineHeight: 32,
  },
  formBlock: {
    width: '100%',
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#334155',
    marginBottom: 8,
  },
  labelSpacing: {
    marginTop: 18,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 14,
    color: Colors.textPrimary,
    backgroundColor: Colors.white,
  },
  passwordContainer: {
    height: 48,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 14,
    paddingRight: 12,
    backgroundColor: Colors.white,
  },
  passwordInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
    height: '100%',
  },
  eyeButton: {
    padding: 4,
  },
  forgotWrapper: {
    alignSelf: 'flex-end',
    marginTop: 10,
    marginBottom: 28,
  },
  forgotText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: Colors.accentCyan,
  },
  loginButton: {
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  buttonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  loginButtonText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '600',
  },
  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 28,
  },
  registerPrompt: {
    fontSize: 13,
    color: '#334155',
  },
  registerLink: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.accentCyan,
  },
  biometricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#CBD5E1',
  },
  biometricText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#334155',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.primaryNavy,
  },
  modalDesc: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: 14,
  },
  modalSuccessBox: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  modalSuccessTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primaryNavy,
    textAlign: 'center',
  },
  resetErrorText: {
    fontSize: 12.5,
    color: Colors.danger,
    fontWeight: '500',
    marginTop: 8,
  },
  modalPrimaryBtn: {
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  modalPrimaryBtnText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  modalSecondaryBtn: {
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Colors.borderInput,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  modalSecondaryBtnText: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  biometricModalBody: {
    alignItems: 'center',
    gap: 12,
  },
  biometricIconCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  biometricActions: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginTop: 6,
  },
});
