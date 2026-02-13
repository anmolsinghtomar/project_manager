import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme/theme';
import StatusBadge from '../components/StatusBadge';
import { storage } from '../services/storage';
import { Ionicons } from '@expo/vector-icons';

/**
 * Screen for displaying project details including description, tech stack,
 * team contributions, and task progress.
 */
const ProjectDetailScreen = ({ route, navigation }) => {
    const { projectId } = route.params;
    const [project, setProject] = useState(null);

    useEffect(() => {
        loadProject();
    }, [projectId]);

    const loadProject = async () => {
        const projects = await storage.getProjects();
        const found = projects.find((p) => p.id === projectId);
        // Ensure tasks array exists to avoid runtime errors
        if (found && !found.tasks) found.tasks = [];
        setProject(found);
    };

    /**
     * Toggles the completion status of a task and persists to storage.
     * @param {number} index - Index of the task in the project's task list.
     */
    const updateTaskStatus = async (index) => {
        const updatedProject = { ...project };
        updatedProject.tasks[index].completed = !updatedProject.tasks[index].completed;
        setProject(updatedProject);
        await storage.updateProject(updatedProject);
    };

    /**
     * Prompts for confirmation before deleting the project.
     */
    const handleDelete = () => {
        Alert.alert(
            'Delete Project',
            'Are you sure you want to delete this project? This action cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        await storage.deleteProject(projectId);
                        navigation.goBack();
                    },
                },
            ]
        );
    };

    if (!project) return null;

    /**
     * Helper component for rendering themed sections.
     */
    const InfoSection = ({ title, icon, children }) => (
        <View style={styles.section}>
            <View style={styles.sectionHeader}>
                <Ionicons
                    name={icon}
                    size={20}
                    color={theme.colors.primary}
                    style={{ marginRight: 8 }}
                />
                <Text style={styles.sectionTitle}>{title}</Text>
            </View>
            <View style={styles.sectionContent}>{children}</View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={theme.colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle} numberOfLines={1}>
                    {project.name}
                </Text>
                <TouchableOpacity
                    onPress={() => navigation.navigate('AddEditProject', { project })}
                >
                    <Ionicons name="create-outline" size={24} color={theme.colors.primary} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.statusRow}>
                    <StatusBadge status={project.status} />
                    <Text style={styles.dateText}>
                        Started: {new Date(project.startDate).toLocaleDateString()}
                    </Text>
                </View>

                <InfoSection title="Description" icon="information-circle-outline">
                    <Text style={styles.bodyText}>
                        {project.description || 'No description provided.'}
                    </Text>
                </InfoSection>

                <InfoSection title="Tech Stack" icon="layers-outline">
                    <View style={styles.tagContainer}>
                        <View style={styles.tag}>
                            <Text style={styles.tagText}>FE: {project.techStack.frontend}</Text>
                        </View>
                        {project.techStack.backend ? (
                            <View style={styles.tag}>
                                <Text style={styles.tagText}>BE: {project.techStack.backend}</Text>
                            </View>
                        ) : null}
                        {project.techStack.database ? (
                            <View style={styles.tag}>
                                <Text style={styles.tagText}>DB: {project.techStack.database}</Text>
                            </View>
                        ) : null}
                        {project.techStack.otherTools ? (
                            <View style={styles.tag}>
                                <Text style={styles.tagText}>
                                    Other: {project.techStack.otherTools}
                                </Text>
                            </View>
                        ) : null}
                    </View>
                </InfoSection>

                {project.teamContributions && project.teamContributions.length > 0 && (
                    <InfoSection title="Team Contributions" icon="people-outline">
                        {project.teamContributions.map((member, index) => (
                            <View key={index} style={styles.teamMember}>
                                <Text style={styles.memberInfo}>
                                    <Text style={{ fontWeight: '600' }}>{member.person}</Text> (
                                    {member.role})
                                </Text>
                                <Text style={styles.memberTasks}>{member.tasks}</Text>
                            </View>
                        ))}
                    </InfoSection>
                )}

                <InfoSection title="Tasks" icon="checkbox-outline">
                    {project.tasks && project.tasks.length > 0 ? (
                        <>
                            <View style={styles.progressBarContainer}>
                                <View
                                    style={[
                                        styles.progressBarFill,
                                        {
                                            width: `${(project.tasks.filter((t) => t.completed).length / project.tasks.length) * 100}%`,
                                        },
                                    ]}
                                />
                            </View>
                            <Text style={styles.progressText}>
                                {project.tasks.filter((t) => t.completed).length} of{' '}
                                {project.tasks.length} tasks completed
                            </Text>

                            {project.tasks.map((task, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={styles.taskItem}
                                    onPress={() => updateTaskStatus(index)}
                                    activeOpacity={0.7}
                                >
                                    <Ionicons
                                        name={task.completed ? 'checkbox' : 'square-outline'}
                                        size={24}
                                        color={
                                            task.completed
                                                ? theme.colors.success
                                                : theme.colors.textSecondary
                                        }
                                        style={{ marginRight: 12 }}
                                    />
                                    <Text
                                        style={[
                                            styles.taskTitle,
                                            task.completed && styles.completedTaskTitle,
                                        ]}
                                    >
                                        {task.title}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </>
                    ) : (
                        <Text style={styles.bodyText}>No tasks added yet.</Text>
                    )}
                </InfoSection>

                {project.notes ? (
                    <InfoSection title="Notes" icon="journal-outline">
                        <Text style={styles.bodyText}>{project.notes}</Text>
                    </InfoSection>
                ) : null}

                <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                    <Ionicons
                        name="trash-outline"
                        size={20}
                        color="#FFFFFF"
                        style={{ marginRight: 8 }}
                    />
                    <Text style={styles.deleteButtonText}>Delete Project</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: theme.spacing.m,
        backgroundColor: theme.colors.card,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    headerTitle: {
        ...theme.typography.title,
        color: theme.colors.textPrimary,
        flex: 1,
        textAlign: 'center',
        marginHorizontal: theme.spacing.m,
    },
    scrollContent: {
        padding: theme.spacing.l,
        paddingBottom: 40,
    },
    statusRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
    },
    dateText: {
        ...theme.typography.caption,
        color: theme.colors.textSecondary,
    },
    section: {
        backgroundColor: theme.colors.card,
        borderRadius: theme.borderRadius.medium,
        padding: theme.spacing.m,
        marginBottom: theme.spacing.m,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.s,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
        paddingBottom: theme.spacing.xs,
    },
    sectionTitle: {
        ...theme.typography.title,
        fontSize: 16,
        color: theme.colors.darkBlue,
    },
    sectionContent: {
        marginTop: theme.spacing.xs,
    },
    bodyText: {
        ...theme.typography.body,
        color: theme.colors.textPrimary,
        lineHeight: 22,
    },
    tagContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    tag: {
        backgroundColor: '#E3F2FD',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
        marginRight: 8,
        marginBottom: 8,
    },
    tagText: {
        ...theme.typography.caption,
        color: theme.colors.primary,
        fontWeight: '600',
    },
    teamMember: {
        marginBottom: theme.spacing.s,
        paddingLeft: theme.spacing.xs,
        borderLeftWidth: 2,
        borderLeftColor: theme.colors.border,
    },
    memberInfo: {
        ...theme.typography.body,
        fontSize: 14,
    },
    memberTasks: {
        ...theme.typography.caption,
        color: theme.colors.textSecondary,
    },
    deleteButton: {
        backgroundColor: theme.colors.error,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.small,
        marginTop: theme.spacing.xl,
    },
    deleteButtonText: {
        color: '#FFFFFF',
        ...theme.typography.title,
        fontSize: 16,
    },
    progressBarContainer: {
        height: 6,
        backgroundColor: theme.colors.border,
        borderRadius: 3,
        marginBottom: theme.spacing.s,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: theme.colors.success,
        borderRadius: 3,
    },
    progressText: {
        ...theme.typography.caption,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.m,
    },
    taskItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: theme.spacing.s,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    taskTitle: {
        ...theme.typography.body,
        color: theme.colors.textPrimary,
        flex: 1,
        marginLeft: 8,
    },
    completedTaskTitle: {
        textDecorationLine: 'line-through',
        color: theme.colors.textSecondary,
    },
});

export default ProjectDetailScreen;
