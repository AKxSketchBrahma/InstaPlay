import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Modal,
    Pressable,
    Animated,
} from 'react-native';
import {
    useEffect,
    useRef
} from "react";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { storage } from '../../../App';

const ProfileBottomSheet = ({
    visible,
    onClose,
    username = 'Vignesh0567',
    setModalState
}) => {
    const user = storage ? JSON.parse(storage.getString("user")) : 'Vignesh0567';
    const insets = useSafeAreaInsets();
    const slideAnim = useRef(new Animated.Value(200)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (visible) {
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 280,
                    useNativeDriver: true,
                }),
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 280,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: 200,
                    duration: 220,
                    useNativeDriver: true,
                }),
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 220,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [visible]);

    const handleLogout = () => {
        setModalState(true);
        onClose();
    };

    const avatarInitial = user?.username ? user?.username?.charAt(0).toUpperCase() : username?.charAt(0).toUpperCase();

    return (
        <Modal
            visible={visible}
            transparent
            animationType="none"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            <Animated.View style={[styles.backdrop, { opacity: fadeAnim }]}>
                <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
            </Animated.View>

            <Animated.View
                style={[
                    styles.sheet,
                    {
                        paddingBottom: insets.bottom + 8,
                        transform: [{ translateY: slideAnim }],
                    },
                ]}
            >
                <View style={styles.handle} />
                <View style={styles.userRow}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{avatarInitial}</Text>
                    </View>
                    <Text style={styles.username}>{user?.username ? user?.username : username}</Text>
                </View>
                <View style={styles.divider} />
                <TouchableOpacity style={styles.logoutRow} onPress={handleLogout} activeOpacity={0.7}>
                    <Text style={styles.logoutIcon}>
                        <Ionicons name="log-out" size={30} />
                    </Text>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </Animated.View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    backdrop: {
        ...StyleSheet.absoluteFill,
        backgroundColor: 'rgba(0,0,0,0.55)',
    },
    sheet: {
        position: 'absolute',
        bottom: 70,
        left: 0,
        right: 0,
        backgroundColor: '#1a2744',
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        paddingTop: 12,
        paddingHorizontal: 0,
        elevation: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    handle: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#3a4d6a',
        alignSelf: 'center',
        marginBottom: 16,
    },
    userRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 14,
        backgroundColor: '#BBC4DD',
        marginHorizontal: 0,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#3a4d6a',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    avatarText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    username: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '500',
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#2a3d56',
    },
    logoutRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 26,
        paddingVertical: 18,
        backgroundColor: "#DDE1EE"
    },
    logoutIcon: {
        marginRight: 14,
    },
    logoutText: {
        fontSize: 16,
        fontWeight: '400',
    },
});

export default ProfileBottomSheet;