import React, { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';

export type OtpChannel = 'email' | 'sms';

interface OtpVerificationModalProps {
  visible: boolean;
  title: string;
  subtitle: string;
  defaultEmail?: string;
  defaultPhone?: string;
  allowTargetEdit?: boolean;
  onClose: () => void;
  onVerified: (channel: OtpChannel, target: string) => void;
}

function generateOtpCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function maskTarget(channel: OtpChannel, value: string): string {
  const trimmed = value.trim();
  if (channel === 'email') {
    const [local, domain] = trimmed.split('@');
    if (!domain || !local) return trimmed;
    const prefix = local.slice(0, Math.min(2, local.length));
    return `${prefix}***@${domain}`;
  }
  if (trimmed.length <= 5) return trimmed;
  return `${trimmed.slice(0, 4)}****${trimmed.slice(-3)}`;
}

export function OtpVerificationModal({
  visible,
  title,
  subtitle,
  defaultEmail = 'pemohon@sicantik.go.id',
  defaultPhone = '081234567890',
  allowTargetEdit = true,
  onClose,
  onVerified,
}: OtpVerificationModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      {visible ? (
        <OtpModalContent
          title={title}
          subtitle={subtitle}
          defaultEmail={defaultEmail}
          defaultPhone={defaultPhone}
          allowTargetEdit={allowTargetEdit}
          onClose={onClose}
          onVerified={onVerified}
        />
      ) : null}
    </Modal>
  );
}

function OtpModalContent({
  title,
  subtitle,
  defaultEmail,
  defaultPhone,
  allowTargetEdit,
  onClose,
  onVerified,
}: Omit<OtpVerificationModalProps, 'visible'> & {
  defaultEmail: string;
  defaultPhone: string;
  allowTargetEdit: boolean;
}) {
  const [stage, setStage] = useState<'channel' | 'otp'>('channel');
  const [channel, setChannel] = useState<OtpChannel>('email');
  const [email, setEmail] = useState(defaultEmail || 'pemohon@sicantik.go.id');
  const [phone, setPhone] = useState(defaultPhone || '081234567890');
  const [generatedCode, setGeneratedCode] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [countdown, setCountdown] = useState(30);
  const [error, setError] = useState('');

  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    if (stage !== 'otp' || countdown <= 0) return;
    const timer = setTimeout(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearTimeout(timer);
  }, [stage, countdown]);

  const activeTarget = channel === 'email' ? email.trim() : phone.trim();

  const handleSendCode = () => {
    setError('');
    if (channel === 'email') {
      if (!activeTarget.includes('@') || !activeTarget.includes('.')) {
        setError('Masukkan alamat email yang valid.');
        return;
      }
    } else {
      const digits = activeTarget.replace(/[^0-9]/g, '');
      if (digits.length < 9) {
        setError('Masukkan nomor HP yang valid (minimal 9 digit).');
        return;
      }
    }

    setGeneratedCode(generateOtpCode());
    setOtpInput('');
    setCountdown(30);
    setStage('otp');
  };

  const handleResend = () => {
    if (countdown > 0) return;
    setGeneratedCode(generateOtpCode());
    setOtpInput('');
    setError('');
    setCountdown(30);
  };

  const handleVerify = () => {
    if (otpInput.length < 6) {
      setError('Masukkan 6 digit kode verifikasi.');
      return;
    }
    if (otpInput !== generatedCode) {
      setError('Kode verifikasi tidak sesuai. Silakan periksa kembali.');
      return;
    }
    setError('');
    onVerified(channel, activeTarget);
  };

  return (
    <KeyboardAvoidingView
      style={styles.backdrop}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.card}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerTitleWrap}>
              <Text style={styles.title}>{title}</Text>
              <Text style={styles.subtitle}>{subtitle}</Text>
            </View>
            <Pressable onPress={onClose} hitSlop={8}>
              <Ionicons name="close" size={22} color={Colors.textSecondary} />
            </Pressable>
          </View>

          {stage === 'channel' ? (
            <View style={styles.body}>
              <Text style={styles.sectionLabel}>
                Pilih Metode Pengiriman Kode Verifikasi
              </Text>

              <View style={styles.channelRow}>
                <Pressable
                  onPress={() => {
                    setChannel('email');
                    setError('');
                  }}
                  style={[
                    styles.channelCard,
                    channel === 'email' && styles.channelCardActive,
                  ]}
                >
                  <View
                    style={[
                      styles.channelIconCircle,
                      channel === 'email' && styles.channelIconCircleActive,
                    ]}
                  >
                    <Ionicons
                      name="mail-outline"
                      size={20}
                      color={
                        channel === 'email'
                          ? Colors.primaryDark
                          : Colors.textSecondary
                      }
                    />
                  </View>
                  <Text
                    style={[
                      styles.channelTitle,
                      channel === 'email' && styles.channelTitleActive,
                    ]}
                  >
                    Email
                  </Text>
                  <Text style={styles.channelHint} numberOfLines={1}>
                    {maskTarget('email', email)}
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => {
                    setChannel('sms');
                    setError('');
                  }}
                  style={[
                    styles.channelCard,
                    channel === 'sms' && styles.channelCardActive,
                  ]}
                >
                  <View
                    style={[
                      styles.channelIconCircle,
                      channel === 'sms' && styles.channelIconCircleActive,
                    ]}
                  >
                    <Ionicons
                      name="chatbubble-ellipses-outline"
                      size={20}
                      color={
                        channel === 'sms'
                          ? Colors.primaryDark
                          : Colors.textSecondary
                      }
                    />
                  </View>
                  <Text
                    style={[
                      styles.channelTitle,
                      channel === 'sms' && styles.channelTitleActive,
                    ]}
                  >
                    SMS
                  </Text>
                  <Text style={styles.channelHint} numberOfLines={1}>
                    {maskTarget('sms', phone)}
                  </Text>
                </Pressable>
              </View>

              <Text style={styles.inputLabel}>
                {channel === 'email' ? 'Alamat Email Tujuan' : 'Nomor HP (SMS)'}
              </Text>
              {allowTargetEdit ? (
                <TextInput
                  style={styles.input}
                  value={channel === 'email' ? email : phone}
                  onChangeText={(val) => {
                    setError('');
                    if (channel === 'email') {
                      setEmail(val);
                    } else {
                      setPhone(val.replace(/[^0-9+]/g, ''));
                    }
                  }}
                  placeholder={
                    channel === 'email'
                      ? 'contoh@email.go.id'
                      : '08xxxxxxxxxx'
                  }
                  placeholderTextColor={Colors.textPlaceholder}
                  keyboardType={
                    channel === 'email' ? 'email-address' : 'phone-pad'
                  }
                  autoCapitalize="none"
                />
              ) : (
                <View style={styles.readonlyBox}>
                  <Text style={styles.readonlyText}>{activeTarget}</Text>
                </View>
              )}

              {error.length > 0 && <Text style={styles.errorText}>{error}</Text>}

              <Pressable
                onPress={handleSendCode}
                style={({ pressed }) => [
                  styles.primaryBtn,
                  pressed && { opacity: 0.9 },
                ]}
              >
                <Text style={styles.primaryBtnText}>
                  Kirim Kode via {channel === 'email' ? 'Email' : 'SMS'}
                </Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.body}>
              <View style={styles.sentInfoRow}>
                <Text style={styles.sentInfoText}>
                  Kode 6 digit telah dikirim melalui{' '}
                  <Text style={styles.boldText}>
                    {channel === 'email' ? 'Email' : 'SMS'}
                  </Text>{' '}
                  ke{' '}
                  <Text style={styles.boldText}>
                    {maskTarget(channel, activeTarget)}
                  </Text>
                </Text>
                <Pressable
                  onPress={() => {
                    setStage('channel');
                    setError('');
                  }}
                >
                  <Text style={styles.changeChannelLink}>Ganti Metode</Text>
                </Pressable>
              </View>

              {/* Simulated Delivery Box for Prototype Testing */}
              <View style={styles.simBox}>
                <View style={styles.simHeader}>
                  <Ionicons
                    name={
                      channel === 'email'
                        ? 'mail-unread-outline'
                        : 'chatbox-ellipses-outline'
                    }
                    size={16}
                    color={Colors.primaryDark}
                  />
                  <Text style={styles.simTitle}>
                    Simulasi {channel === 'email' ? 'Email Masuk' : 'SMS Masuk'}
                  </Text>
                </View>
                <View style={styles.simCodeRow}>
                  <Text style={styles.simBody}>
                    Kode OTP Anda:{' '}
                    <Text style={styles.simCode}>{generatedCode}</Text>
                  </Text>
                  <Pressable
                    onPress={() => {
                      setOtpInput(generatedCode);
                      setError('');
                    }}
                    style={styles.autoFillBadge}
                  >
                    <Text style={styles.autoFillText}>Isi Otomatis</Text>
                  </Pressable>
                </View>
              </View>

              {/* 6-Digit OTP Boxes */}
              <Pressable
                onPress={() => inputRef.current?.focus()}
                style={styles.otpBoxesWrapper}
              >
                <View style={styles.otpBoxesRow}>
                  {[0, 1, 2, 3, 4, 5].map((index) => {
                    const digit = otpInput[index] || '';
                    const isFocused =
                      otpInput.length === index ||
                      (otpInput.length === 6 && index === 5);
                    return (
                      <View
                        key={index}
                        style={[
                          styles.otpBox,
                          digit.length > 0 && styles.otpBoxFilled,
                          isFocused && styles.otpBoxActive,
                        ]}
                      >
                        <Text style={styles.otpDigit}>{digit}</Text>
                      </View>
                    );
                  })}
                </View>
                <TextInput
                  ref={inputRef}
                  value={otpInput}
                  onChangeText={(val) => {
                    setError('');
                    setOtpInput(val.replace(/[^0-9]/g, '').slice(0, 6));
                  }}
                  keyboardType="number-pad"
                  maxLength={6}
                  style={styles.hiddenOtpInput}
                  autoFocus
                />
              </Pressable>

              {error.length > 0 && <Text style={styles.errorText}>{error}</Text>}

              <View style={styles.resendRow}>
                {countdown > 0 ? (
                  <Text style={styles.resendCountdown}>
                    Kirim ulang kode dalam {countdown} detik
                  </Text>
                ) : (
                  <Pressable onPress={handleResend}>
                    <Text style={styles.resendLink}>
                      Kirim Ulang Kode Verifikasi
                    </Text>
                  </Pressable>
                )}
              </View>

              <Pressable
                onPress={handleVerify}
                style={({ pressed }) => [
                  styles.primaryBtn,
                  otpInput.length < 6 && styles.primaryBtnDimmed,
                  pressed && { opacity: 0.9 },
                ]}
              >
                <Text style={styles.primaryBtnText}>Verifikasi Kode</Text>
              </Pressable>
            </View>
          )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    padding: 22,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 6,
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
    marginTop: 3,
    lineHeight: 18,
  },
  body: {
    gap: 12,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  channelRow: {
    flexDirection: 'row',
    gap: 10,
  },
  channelCard: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 12,
    backgroundColor: '#F8FAFC',
    alignItems: 'flex-start',
    gap: 4,
  },
  channelCardActive: {
    borderColor: Colors.primaryDark,
    backgroundColor: '#EFF6FF',
  },
  channelIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  channelIconCircleActive: {
    backgroundColor: Colors.tabActiveBg,
  },
  channelTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  channelTitleActive: {
    color: Colors.primaryNavy,
  },
  channelHint: {
    fontSize: 11.5,
    color: Colors.textMuted,
  },
  inputLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginTop: 2,
  },
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: Colors.borderInput,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14,
    color: Colors.textPrimary,
    backgroundColor: Colors.white,
  },
  readonlyBox: {
    height: 46,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    justifyContent: 'center',
    backgroundColor: Colors.surfaceLight,
  },
  readonlyText: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  sentInfoRow: {
    gap: 4,
  },
  sentInfoText: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
  boldText: {
    fontWeight: '700',
    color: Colors.primaryNavy,
  },
  changeChannelLink: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.accentCyan,
    alignSelf: 'flex-start',
  },
  simBox: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 12,
    padding: 12,
    gap: 6,
  },
  simHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  simTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  simCodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  simBody: {
    fontSize: 12.5,
    color: Colors.textPrimary,
  },
  simCode: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 2,
    color: Colors.primaryDark,
  },
  autoFillBadge: {
    backgroundColor: Colors.tabActiveBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  autoFillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.primaryNavy,
  },
  otpBoxesWrapper: {
    position: 'relative',
    marginTop: 4,
  },
  otpBoxesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  otpBox: {
    flex: 1,
    height: 48,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  otpBoxFilled: {
    borderColor: Colors.primaryNavy,
    backgroundColor: '#F8FAFC',
  },
  otpBoxActive: {
    borderColor: Colors.accentCyan,
  },
  otpDigit: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primaryNavy,
  },
  hiddenOtpInput: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    opacity: 0.01,
    zIndex: 2,
  },
  errorText: {
    fontSize: 12.5,
    color: Colors.danger,
    fontWeight: '500',
  },
  resendRow: {
    alignItems: 'center',
    paddingVertical: 2,
  },
  resendCountdown: {
    fontSize: 12.5,
    color: Colors.textMuted,
  },
  resendLink: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.accentCyan,
  },
  primaryBtn: {
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  primaryBtnDimmed: {
    opacity: 0.72,
  },
  primaryBtnText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '600',
  },
});
