import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../theme/theme';
import StatusBadge from './StatusBadge';
import { Ionicons } from '@expo/vector-icons';

const ProjectCard = ({ project, onPress }) => {
    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
            activeOpacity={0.9}
        >
            <View style={styles.header}>
                <Text style={styles.title} numberOfLines={1}>{project.name}</Text>
                <StatusBadge status={project.status} />
            </View>

            <Text style={styles.description} numberOfLines={2}>
                {project.description}
            </Text>

            <View style={styles.footer}>
                <View style={styles.techStack}>
                    <Ionicons name="code-slash-outline" size={16} color={theme.colors.textSecondary} style={{ marginRight: 4 }} />
                    <Text style={styles.metaText} numberOfLines={1}>
                        {project.techStack.frontend} {project.techStack.backend ? `| ${project.techStack.backend}` : ''}
                    </Text>
                </View>
                <Text style={styles.dateText}>
                    {new Date(project.startDate).toLocaleDateString()}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.card,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.medium,
        marginBottom: theme.spacing.m,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.s,
    },
    title: {
        ...theme.typography.title,
        color: theme.colors.textPrimary,
        flex: 1,
        marginRight: theme.spacing.s,
    },
    description: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.m,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        paddingTop: theme.spacing.s,
    },
    techStack: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    metaText: {
        ...theme.typography.small,
        color: theme.colors.textSecondary,
    },
    dateText: {
        ...theme.typography.small,
        color: theme.colors.textSecondary,
    },
});

export default ProjectCard;
