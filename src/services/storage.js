import AsyncStorage from '@react-native-async-storage/async-storage';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = '@project_manager_projects';

/**
 * Storage service for managing project data locally.
 * Uses AsyncStorage for persistence and uuid for unique identification.
 */
export const storage = {
    /**
     * Retrieves all projects from storage.
     * @returns {Promise<Array>} List of projects or empty array on error/null.
     */
    getProjects: async () => {
        try {
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (e) {
            console.error('Error fetching projects from AsyncStorage:', e);
            return [];
        }
    },

    /**
     * Saves a new project with a generated ID and start date.
     * @param {Object} project - The project data to save.
     * @returns {Promise<Object>} The newly created project.
     */
    saveProject: async (project) => {
        try {
            const projects = await storage.getProjects();
            const newProject = {
                ...project,
                id: uuidv4(),
                startDate: new Date().toISOString(),
            };
            const updatedProjects = [...projects, newProject];
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProjects));
            return newProject;
        } catch (e) {
            console.error('Error saving project to AsyncStorage:', e);
            throw e;
        }
    },

    /**
     * Updates an existing project by ID.
     * @param {Object} updatedProject - The updated project data including ID.
     * @returns {Promise<Object>} The updated project.
     */
    updateProject: async (updatedProject) => {
        try {
            const projects = await storage.getProjects();
            const index = projects.findIndex((p) => p.id === updatedProject.id);
            if (index !== -1) {
                projects[index] = updatedProject;
                await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
                return updatedProject;
            }
            throw new Error(`Project with ID ${updatedProject.id} not found`);
        } catch (e) {
            console.error('Error updating project in AsyncStorage:', e);
            throw e;
        }
    },

    /**
     * Deletes a project by ID.
     * @param {string} projectId - The ID of the project to delete.
     * @returns {Promise<boolean>} True if deletion was successful.
     */
    deleteProject: async (projectId) => {
        try {
            const projects = await storage.getProjects();
            const updatedProjects = projects.filter((p) => p.id !== projectId);
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProjects));
            return true;
        } catch (e) {
            console.error('Error deleting project from AsyncStorage:', e);
            throw e;
        }
    },
};
