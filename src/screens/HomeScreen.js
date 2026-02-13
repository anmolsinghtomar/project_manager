import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme/theme';
import ProjectCard from '../components/ProjectCard';
import SearchBar from '../components/SearchBar';
import { storage } from '../services/storage';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

const HomeScreen = ({ navigation }) => {
    const [projects, setProjects] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');

    const filters = ['All', 'Active', 'Planned', 'Completed'];

    const loadProjects = async () => {
        const data = await storage.getProjects();
        setProjects(data);
    };

    useFocusEffect(
        useCallback(() => {
            loadProjects();
        }, [])
    );

    const filteredProjects = projects.filter((project) => {
        const matchesSearch =
            project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.techStack.frontend.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter =
            activeFilter === 'All' || project.status.toLowerCase() === activeFilter.toLowerCase();
        return matchesSearch && matchesFilter;
    });

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.header}>
                <Text style={styles.title}>Projects</Text>
                <TouchableOpacity
                    testID="addButton"
                    style={styles.addButton}
                    onPress={() => navigation.navigate('AddEditProject')}
                    activeOpacity={0.8}
                >
                    <Ionicons name="add" size={24} color="#FFFFFF" />
                </TouchableOpacity>
            </View>

            <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

            <View style={styles.filterContainer}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filterScroll}
                >
                    {filters.map((filter) => (
                        <TouchableOpacity
                            key={filter}
                            style={[
                                styles.filterChip,
                                activeFilter === filter && styles.activeFilterChip,
                            ]}
                            onPress={() => setActiveFilter(filter)}
                        >
                            <Text
                                style={[
                                    styles.filterText,
                                    activeFilter === filter && styles.activeFilterText,
                                ]}
                            >
                                {filter}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <FlatList
                data={filteredProjects}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ProjectCard
                        project={item}
                        onPress={() => navigation.navigate('ProjectDetail', { projectId: item.id })}
                    />
                )}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons
                            name="folder-open-outline"
                            size={64}
                            color={theme.colors.neutral}
                        />
                        <Text style={styles.emptyText}>No projects found</Text>
                        <TouchableOpacity
                            style={styles.createButton}
                            onPress={() => navigation.navigate('AddEditProject')}
                        >
                            <Text style={styles.createButtonText}>Create New Project</Text>
                        </TouchableOpacity>
                    </View>
                }
            />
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
        paddingHorizontal: theme.spacing.l,
        paddingTop: theme.spacing.l,
        paddingBottom: theme.spacing.m,
    },
    title: {
        ...theme.typography.headlineLarge,
        color: theme.colors.textPrimary,
    },
    addButton: {
        backgroundColor: theme.colors.primary,
        padding: 8,
        borderRadius: theme.borderRadius.full,
        ...theme.shadows.small,
    },
    filterContainer: {
        height: 60,
        marginBottom: theme.spacing.s,
    },
    filterScroll: {
        paddingHorizontal: theme.spacing.l,
        alignItems: 'center',
    },
    filterChip: {
        paddingHorizontal: theme.spacing.l,
        paddingVertical: 10,
        borderRadius: theme.borderRadius.full,
        backgroundColor: theme.colors.card,
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginRight: theme.spacing.s,
        ...theme.shadows.small,
    },
    activeFilterChip: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
        ...theme.shadows.medium,
    },
    filterText: {
        ...theme.typography.body,
        fontSize: 14,
        fontWeight: '600',
        color: theme.colors.textSecondary,
    },
    activeFilterText: {
        color: '#FFFFFF',
    },
    listContent: {
        paddingHorizontal: theme.spacing.l,
        paddingBottom: 100,
        paddingTop: theme.spacing.s,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
        opacity: 0.8,
    },
    emptyText: {
        ...theme.typography.title,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.m,
        marginBottom: theme.spacing.s,
    },
    createButton: {
        marginTop: theme.spacing.l,
        backgroundColor: theme.colors.primary,
        paddingVertical: 14,
        paddingHorizontal: 28,
        borderRadius: theme.borderRadius.full,
        ...theme.shadows.medium,
    },
    createButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default HomeScreen;
