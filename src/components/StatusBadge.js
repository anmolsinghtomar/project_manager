import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

/**
 * Badge component for displaying project status with dynamic colors.
 */
const StatusBadge = ({ status }) => {
    const getStatusColors = () => {
        switch (status.toLowerCase()) {
            case 'active':
                return { bg: '#DBEAFE', text: '#1E40AF' }; // Blue 100 / Blue 800
            case 'planned':
                return { bg: '#FEF3C7', text: '#92400E' }; // Amber 100 / Amber 800
            case 'completed':
                return { bg: '#DCFCE7', text: '#166534' }; // Green 100 / Green 800
            default:
                return { bg: '#F1F5F9', text: '#475569' }; // Slate 100 / Slate 600
        }
    };

    const { bg, text } = getStatusColors();

    return (
        <View style={[styles.badge, { backgroundColor: bg }]}>
            <Text style={[styles.text, { color: text }]}>{status}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    badge: {
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: theme.borderRadius.full,
        alignSelf: 'flex-start',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    text: {
        ...theme.typography.small,
        fontWeight: '700',
        textTransform: 'capitalize',
    },
});

export default StatusBadge;
