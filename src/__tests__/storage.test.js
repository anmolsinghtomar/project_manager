import AsyncStorage from '@react-native-async-storage/async-storage';
import { storage } from '../services/storage';

// Override the default mock from jest.setup.js with fine-grained control
jest.mock('@react-native-async-storage/async-storage', () => ({
    getItem: jest.fn(),
    setItem: jest.fn(),
}));

describe('Storage Service', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    // Test: returns an empty array when storage is empty
    it('returns empty array when no data exists', async () => {
        AsyncStorage.getItem.mockResolvedValue(null);

        const projects = await storage.getProjects();

        expect(projects).toEqual([]);
        expect(AsyncStorage.getItem).toHaveBeenCalledWith('@project_manager_projects');
    });

    // Test: returns parsed projects from storage
    it('returns parsed data when projects exist', async () => {
        const mockProjects = [{ id: '1', name: 'Test Project' }];
        AsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProjects));

        const projects = await storage.getProjects();

        expect(projects).toEqual(mockProjects);
    });

    // Test: saving a new project assigns an ID and date
    it('saves a new project with auto-generated ID and date', async () => {
        AsyncStorage.getItem.mockResolvedValue(null);
        AsyncStorage.setItem.mockResolvedValue(undefined);

        const projectData = { name: 'New App' };
        const saved = await storage.saveProject(projectData);

        expect(saved).toHaveProperty('id');
        expect(saved).toHaveProperty('startDate');
        expect(saved.name).toBe('New App');
        expect(AsyncStorage.setItem).toHaveBeenCalledWith(
            '@project_manager_projects',
            expect.stringContaining('New App')
        );
    });

    // Test: updating an existing project persists changes
    it('updates an existing project', async () => {
        const existing = [{ id: 'abc', name: 'Old Name' }];
        AsyncStorage.getItem.mockResolvedValue(JSON.stringify(existing));
        AsyncStorage.setItem.mockResolvedValue(undefined);

        const updated = await storage.updateProject({
            id: 'abc',
            name: 'Updated Name',
        });

        expect(updated.name).toBe('Updated Name');
        expect(AsyncStorage.setItem).toHaveBeenCalled();
    });

    // Test: deleting a project removes it from the list
    it('deletes a project by ID', async () => {
        const existing = [
            { id: 'aaa', name: 'Keep' },
            { id: 'bbb', name: 'Delete' },
        ];
        AsyncStorage.getItem.mockResolvedValue(JSON.stringify(existing));
        AsyncStorage.setItem.mockResolvedValue(undefined);

        const result = await storage.deleteProject('bbb');

        expect(result).toBe(true);
        const savedData = JSON.parse(AsyncStorage.setItem.mock.calls[0][1]);
        expect(savedData).toHaveLength(1);
        expect(savedData[0].id).toBe('aaa');
    });

    // Test: returns empty array on storage read error
    it('returns empty array on storage error', async () => {
        AsyncStorage.getItem.mockRejectedValue(new Error('Storage error'));

        const projects = await storage.getProjects();

        expect(projects).toEqual([]);
    });
});
