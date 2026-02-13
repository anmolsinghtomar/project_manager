import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme/theme';
import { storage } from '../services/storage';
import { Ionicons } from '@expo/vector-icons';

/**
 * Screen for creating a new project or editing an existing one.
 */
const AddEditProjectScreen = ({ route, navigation }) => {
    // Check if we are editing an existing project passed via navigation params
    const editingProject = route.params?.project;

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        status: 'Active',
        techStack: { frontend: '', backend: '', database: '', otherTools: '' },
        teamContributions: [],
        tasks: [],
        notes: '',
    });

    const [newMember, setNewMember] = useState({ person: '', role: '', tasks: '' });
    const [newTask, setNewTask] = useState('');

    const addTask = () => {
        if (!newTask.trim()) return;
        setFormData({
            ...formData,
            tasks: [...formData.tasks, { title: newTask.trim(), completed: false }],
        });
        setNewTask('');
    };

    const removeTask = (index) => {
        const updated = [...formData.tasks];
        updated.splice(index, 1);
        setFormData({ ...formData, tasks: updated });
    };

    const toggleTaskCompletion = (index) => {
        const updated = [...formData.tasks];
        updated[index].completed = !updated[index].completed;
        setFormData({ ...formData, tasks: updated });
    };

    const addTeamMember = () => {
        if (!newMember.person || !newMember.role) return;
        setFormData({
            ...formData,
            teamContributions: [...formData.teamContributions, newMember],
        });
        setNewMember({ person: '', role: '', tasks: '' });
    };

    const removeTeamMember = (index) => {
        const updated = [...formData.teamContributions];
        updated.splice(index, 1);
        setFormData({ ...formData, teamContributions: updated });
    };

    useEffect(() => {
        if (editingProject) {
            setFormData({
                ...editingProject,
                tasks: editingProject.tasks || [],
            });
        }
    }, [editingProject]);

    const updateTechStack = (key, value) => {
        setFormData({
            ...formData,
            techStack: { ...formData.techStack, [key]: value },
        });
    };

    const handleSave = async () => {
        if (!formData.name || !formData.techStack.frontend) {
            Alert.alert('Error', 'Please fill in all required fields (*)');
            return;
        }

        try {
            if (editingProject) {
                await storage.updateProject(formData);
            } else {
                await storage.saveProject(formData);
            }
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', 'Failed to save project.');
        }
    };

    const FormInput = ({
        label,
        value,
        onChangeText,
        placeholder,
        required,
        multiline,
        numberOfLines,
    }) => (
        <View style={styles.inputGroup}>
            <Text style={styles.label}>
                {label} {required && <Text style={{ color: theme.colors.error }}>*</Text>}
            </Text>
            <TextInput
                style={[styles.input, multiline && styles.textArea]}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                multiline={multiline}
                numberOfLines={numberOfLines}
                placeholderTextColor={theme.colors.textSecondary}
            />
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.navButton}>Cancel</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>
                    {editingProject ? 'Edit Project' : 'New Project'}
                </Text>
                <TouchableOpacity onPress={handleSave}>
                    <Text
                        style={[
                            styles.navButton,
                            { color: theme.colors.primary, fontWeight: '700' },
                        ]}
                    >
                        Save
                    </Text>
                </TouchableOpacity>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <FormInput
                        label="Project Name"
                        value={formData.name}
                        onChangeText={(text) => setFormData({ ...formData, name: text })}
                        placeholder="e.g. Portfolio Website"
                        required
                    />

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Status</Text>
                        <View style={styles.statusRow}>
                            {['Active', 'Planned', 'Completed'].map((status) => (
                                <TouchableOpacity
                                    key={status}
                                    style={[
                                        styles.statusButton,
                                        formData.status === status && {
                                            backgroundColor: theme.colors.primary,
                                            borderColor: theme.colors.primary,
                                        },
                                    ]}
                                    onPress={() => setFormData({ ...formData, status })}
                                >
                                    <Text
                                        style={[
                                            styles.statusButtonText,
                                            formData.status === status && { color: '#FFFFFF' },
                                        ]}
                                    >
                                        {status}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <FormInput
                        label="Description"
                        value={formData.description}
                        onChangeText={(text) => setFormData({ ...formData, description: text })}
                        placeholder="What is this project about?"
                        multiline
                        numberOfLines={3}
                    />

                    <Text style={styles.sectionHeader}>Tech Stack</Text>
                    <FormInput
                        label="Frontend"
                        value={formData.techStack.frontend}
                        onChangeText={(val) => updateTechStack('frontend', val)}
                        placeholder="e.g. React Native, Next.js"
                        required
                    />
                    <FormInput
                        label="Backend"
                        value={formData.techStack.backend}
                        onChangeText={(val) => updateTechStack('backend', val)}
                        placeholder="e.g. Node.js, Python"
                    />
                    <FormInput
                        label="Database"
                        value={formData.techStack.database}
                        onChangeText={(val) => updateTechStack('database', val)}
                        placeholder="e.g. PostgreSQL, MongoDB"
                    />
                    <FormInput
                        label="Other Tools"
                        value={formData.techStack.otherTools}
                        onChangeText={(val) => updateTechStack('otherTools', val)}
                        placeholder="e.g. Docker, AWS"
                    />

                    <Text style={styles.sectionHeader}>Tasks</Text>
                    <View style={styles.teamAdder}>
                        <TextInput
                            style={[styles.input, { flex: 1, marginBottom: 0 }]}
                            placeholder="Add a new task (e.g. Design Wireframes)"
                            value={newTask}
                            onChangeText={setNewTask}
                            onSubmitEditing={addTask}
                        />
                        <TouchableOpacity style={styles.addButton} onPress={addTask}>
                            <Ionicons name="add" size={24} color="#FFFFFF" />
                        </TouchableOpacity>
                    </View>

                    {formData.tasks.map((task, index) => (
                        <View key={index} style={styles.memberTag}>
                            <TouchableOpacity
                                onPress={() => toggleTaskCompletion(index)}
                                style={{ marginRight: 8 }}
                            >
                                <Ionicons
                                    name={task.completed ? 'checkbox' : 'square-outline'}
                                    size={24}
                                    color={
                                        task.completed
                                            ? theme.colors.success
                                            : theme.colors.textSecondary
                                    }
                                />
                            </TouchableOpacity>
                            <Text style={[styles.taskText, task.completed && styles.completedTask]}>
                                {task.title}
                            </Text>
                            <TouchableOpacity
                                onPress={() => removeTask(index)}
                                style={{ marginLeft: 'auto' }}
                            >
                                <Ionicons
                                    name="close-circle"
                                    size={20}
                                    color={theme.colors.error}
                                />
                            </TouchableOpacity>
                        </View>
                    ))}

                    <Text style={styles.sectionHeader}>Team Contributions</Text>
                    <View style={styles.teamAdder}>
                        <TextInput
                            style={[styles.input, { flex: 1, marginBottom: 0 }]}
                            placeholder="Person Name"
                            value={newMember.person}
                            onChangeText={(val) => setNewMember({ ...newMember, person: val })}
                        />
                        <TouchableOpacity style={styles.addButton} onPress={addTeamMember}>
                            <Ionicons name="add" size={24} color="#FFFFFF" />
                        </TouchableOpacity>
                    </View>
                    <TextInput
                        style={[styles.input, { marginTop: 8 }]}
                        placeholder="Role (e.g. Designer, Backend)"
                        value={newMember.role}
                        onChangeText={(val) => setNewMember({ ...newMember, role: val })}
                    />
                    <TextInput
                        style={[styles.input, { marginTop: 8 }]}
                        placeholder="Tasks (e.g. UI Design, API Auth)"
                        value={newMember.tasks}
                        onChangeText={(val) => setNewMember({ ...newMember, tasks: val })}
                    />

                    {formData.teamContributions.map((member, index) => (
                        <View key={index} style={styles.memberTag}>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.memberTagText}>
                                    <Text style={{ fontWeight: '700' }}>{member.person}</Text> -{' '}
                                    {member.role}
                                </Text>
                                <Text style={styles.memberTagSubtext}>{member.tasks}</Text>
                            </View>
                            <TouchableOpacity onPress={() => removeTeamMember(index)}>
                                <Ionicons
                                    name="close-circle"
                                    size={20}
                                    color={theme.colors.error}
                                />
                            </TouchableOpacity>
                        </View>
                    ))}

                    <Text style={styles.sectionHeader}>Additional Info</Text>
                    <FormInput
                        label="Notes"
                        value={formData.notes}
                        onChangeText={(text) => setFormData({ ...formData, notes: text })}
                        placeholder="Any other details..."
                        multiline
                        numberOfLines={4}
                    />
                </ScrollView>
            </KeyboardAvoidingView>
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
    },
    navButton: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
        fontSize: 16,
    },
    scrollContent: {
        padding: theme.spacing.l,
    },
    sectionHeader: {
        ...theme.typography.headlineMedium,
        fontSize: 18,
        marginTop: theme.spacing.l,
        marginBottom: theme.spacing.m,
        color: theme.colors.darkBlue,
    },
    inputGroup: {
        marginBottom: theme.spacing.m,
    },
    label: {
        ...theme.typography.caption,
        fontWeight: '600',
        color: theme.colors.textPrimary,
        marginBottom: theme.spacing.xs,
    },
    input: {
        backgroundColor: theme.colors.card,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 8,
        padding: theme.spacing.m,
        ...theme.typography.body,
        color: theme.colors.textPrimary,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    statusRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    statusButton: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 8,
        marginHorizontal: 4,
        backgroundColor: theme.colors.card,
    },
    statusButtonText: {
        ...theme.typography.caption,
        fontWeight: '600',
        color: theme.colors.textSecondary,
    },
    teamAdder: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    addButton: {
        backgroundColor: theme.colors.primary,
        width: 44,
        height: 44,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    memberTag: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E3F2FD',
        padding: theme.spacing.s,
        borderRadius: 8,
        marginTop: 8,
    },
    memberTagText: {
        ...theme.typography.caption,
        color: theme.colors.primary,
    },
    memberTagSubtext: {
        fontSize: 10,
        color: theme.colors.textSecondary,
    },
    taskText: {
        ...theme.typography.body,
        color: theme.colors.textPrimary,
        flex: 1,
    },
    completedTask: {
        textDecorationLine: 'line-through',
        color: theme.colors.textSecondary,
    },
});

export default AddEditProjectScreen;
