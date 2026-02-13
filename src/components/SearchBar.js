import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';
import { Ionicons } from '@expo/vector-icons';

/**
 * Search bar component with an icon.
 */
const SearchBar = ({ value, onChangeText, placeholder = 'Search projects...' }) => {
    return (
        <View style={styles.container}>
            <Ionicons
                name="search"
                size={20}
                color={theme.colors.textSecondary}
                style={styles.icon}
            />
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={theme.colors.textSecondary}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.card,
        borderRadius: theme.borderRadius.full,
        paddingHorizontal: theme.spacing.m,
        marginHorizontal: theme.spacing.l,
        marginBottom: theme.spacing.m,
        height: 50,
        ...theme.shadows.small,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    icon: {
        marginRight: theme.spacing.s,
    },
    input: {
        flex: 1,
        ...theme.typography.body,
        color: theme.colors.textPrimary,
        height: '100%',
    },
});

export default SearchBar;
