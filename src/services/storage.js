import AsyncStorage from '@react-native-async-storage/async-storage';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = '@project_manager_projects';

export const storage = {
    getProjects: async () => {
        try {
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (e) {
            console.error('Error fetching projects:', e);
            return [];
        }
    },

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
            console.error('Error saving project:', e);
            throw e;
        }
    },

    updateProject: async (updatedProject) => {
        try {
            const projects = await storage.getProjects();
            const index = projects.findIndex((p) => p.id === updatedProject.id);
            if (index !== -1) {
                projects[index] = updatedProject;
                await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
                return updatedProject;
            }
            throw new Error('Project not found');
        } catch (e) {
            console.error('Error updating project:', e);
            throw e;
        }
    },

    deleteProject: async (projectId) => {
        try {
            const projects = await storage.getProjects();
            const updatedProjects = projects.filter((p) => p.id !== projectId);
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProjects));
            return true;
        } catch (e) {
            console.error('Error deleting project:', e);
            throw e;
        }
    },
};
