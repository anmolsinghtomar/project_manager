import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../theme/theme';
import StatusBadge from './StatusBadge';
import { Ionicons } from '@expo/vector-icons';

/**
 * A card component that displays a summary of a project.
 * @param {Object} project - The project data object.
 * @param {Function} onPress - Logic to execute when the card is tapped.
 */
const ProjectCard = ({ project, onPress }) => {
    // Calculate progress percentage, defaulting to 0 if no tasks
    const totalTasks = project.tasks?.length || 0;
    const completedTasks = project.tasks?.filter((t) => t.completed).length || 0;
    const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return (
        <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
            <View style={styles.header}>
                <Text style={styles.title} numberOfLines={1}>
                    {project.name}
                </Text>
                <StatusBadge status={project.status} />
            </View>

            <Text style={styles.description} numberOfLines={2}>
                {project.description}
            </Text>

            {totalTasks > 0 && (
                <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
                    </View>
                    <Text style={styles.progressText}>{progressPercent}%</Text>
                </View>
            )}

            <View style={styles.footer}>
                <View style={styles.techStack}>
                    <Ionicons
                        name="code-slash-outline"
                        size={16}
                        color={theme.colors.textSecondary}
                        style={{ marginRight: 4 }}
                    />
                    <Text style={styles.metaText} numberOfLines={1}>
                        {project.techStack.frontend}{' '}
                        {project.techStack.backend ? `| ${project.techStack.backend}` : ''}
                    </Text>
                </View>
                <Text style={styles.dateText}>
                    {project.startDate
                        ? new Date(project.startDate).toLocaleDateString()
                        : 'No date'}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.card,
        padding: theme.spacing.l,
        borderRadius: theme.borderRadius.large,
        marginBottom: theme.spacing.m,
        ...theme.shadows.medium,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: theme.spacing.s,
    },
    title: {
        ...theme.typography.headlineMedium,
        fontSize: 20,
        color: theme.colors.textPrimary,
        flex: 1,
        marginRight: theme.spacing.m,
        lineHeight: 28,
    },
    description: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.l,
        lineHeight: 22,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: theme.spacing.m,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    techStack: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: theme.spacing.m,
    },
    metaText: {
        ...theme.typography.small,
        color: theme.colors.textSecondary,
        fontWeight: '600',
        marginLeft: 6,
    },
    dateText: {
        ...theme.typography.small,
        color: theme.colors.neutral,
        fontWeight: '500',
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.m,
    },
    progressBar: {
        flex: 1,
        height: 6,
        backgroundColor: theme.colors.background,
        borderRadius: 3,
        marginRight: theme.spacing.s,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: theme.colors.success,
        borderRadius: 3,
    },
    progressText: {
        fontSize: 12,
        fontWeight: '600',
        color: theme.colors.textSecondary,
    },
});

export default ProjectCard;
