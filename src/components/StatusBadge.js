import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

const StatusBadge = ({ status }) => {
    const getBadgeStyle = () => {
        switch (status.toLowerCase()) {
            case 'active':
                return { backgroundColor: theme.colors.success };
            case 'planned':
                return { backgroundColor: theme.colors.warning };
            case 'completed':
                return { backgroundColor: theme.colors.neutralGray };
            default:
                return { backgroundColor: theme.colors.neutralGray };
        }
    };

    return (
        <View style={[styles.badge, getBadgeStyle()]}>
            <Text style={styles.text}>{status.toUpperCase()}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    badge: {
        paddingVertical: theme.spacing.xs,
        paddingHorizontal: theme.spacing.m,
        borderRadius: theme.borderRadius.full,
        alignSelf: 'flex-start',
    },
    text: {
        color: '#FFFFFF',
        ...theme.typography.caption,
        fontWeight: '600',
    },
});

export default StatusBadge;
