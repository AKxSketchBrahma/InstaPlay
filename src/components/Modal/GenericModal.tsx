import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';

interface GenericModalProps {
  visible: boolean;

  title: string;
  message?: string;

  confirmText?: string;
  cancelText?: string;

  onConfirm: () => void;
  onCancel: () => void;

  confirmButtonColor?: string;
  cancelButtonColor?: string;

  closeOnBackdropPress?: boolean;
}

const GenericModal: React.FC<GenericModalProps> = ({
  visible,
  title,
  message,

  confirmText = 'Yes',
  cancelText = 'No',

  onConfirm,
  onCancel,

  confirmButtonColor = '#FF7E6B',
  cancelButtonColor = '#FFFFFF',

  closeOnBackdropPress = true,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <Pressable
        style={styles.backdrop}
        onPress={closeOnBackdropPress ? onCancel : undefined}
      >
        <Pressable style={styles.modalContainer}>
          <Text style={styles.title}>{title}</Text>

          {message ? (
            <Text style={styles.message}>{message}</Text>
          ) : null}

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[
                styles.button,
                styles.cancelButton,
                { backgroundColor: cancelButtonColor },
              ]}
              activeOpacity={0.8}
              onPress={onCancel}
            >
              <Text style={styles.cancelText}>{cancelText}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.button,
                { backgroundColor: confirmButtonColor },
              ]}
              activeOpacity={0.8}
              onPress={onConfirm}
            >
              <Text style={styles.confirmText}>{confirmText}</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default GenericModal;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  modalContainer: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 24,
    alignItems: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#111',
    textAlign: 'center',
  },

  message: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    color: '#666',
  },

  buttonRow: {
    flexDirection: 'row',
    marginTop: 28,
    width: '100%',
    gap: 12,
  },

  button: {
    flex: 1,
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cancelButton: {
    borderWidth: 1,
    borderColor: '#FF8A75',
  },

  cancelText: {
    color: '#FF8A75',
    fontSize: 18,
    fontWeight: '500',
  },

  confirmText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});