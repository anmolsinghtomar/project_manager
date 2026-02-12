import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';
import { Ionicons } from '@expo/vector-icons';

const SearchBar = ({ value, onChangeText, placeholder = "Search projects..." }) => {
    return (
        <View style={styles.container}>
            <Ionicons name="search" size={20} color={theme.colors.textSecondary} style={styles.icon} />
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
        backgroundColor: '#F0F0F0',
        borderRadius: 10,
        paddingHorizontal: theme.spacing.m,
        marginHorizontal: theme.spacing.l,
        marginVertical: theme.spacing.s,
        height: 44,
    },
    icon: {
        marginRight: theme.spacing.s,
    },
    input: {
        flex: 1,
        ...theme.typography.body,
        color: theme.colors.textPrimary,
    },
});

export default SearchBar;
