import React from 'react';
import { render, waitFor, fireEvent } from '@testing-library/react-native';
import HomeScreen from '../screens/HomeScreen';
import { storage } from '../services/storage';
import { useFocusEffect } from '@react-navigation/native';

// Mock storage module
jest.mock('../services/storage', () => ({
    storage: { getProjects: jest.fn() },
}));

const navigation = { navigate: jest.fn() };

describe('HomeScreen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        // Make useFocusEffect directly invoke the callback creator
        useFocusEffect.mockImplementation((callbackCreator) => {
            // useFocusEffect receives the result of useCallback, which is a function
            // Call it immediately to simulate focus
            if (typeof callbackCreator === 'function') {
                callbackCreator();
            }
        });
    });

    // Test: renders title and loads projects from storage
    it('renders header and project list', async () => {
        const mockProjects = [
            {
                id: '1',
                name: 'App One',
                status: 'Active',
                description: 'First app',
                techStack: { frontend: 'React' },
                startDate: '2024-01-01',
                tasks: [],
            },
        ];
        storage.getProjects.mockResolvedValue(mockProjects);

        const { getByText } = render(<HomeScreen navigation={navigation} />);

        // Header is always present
        expect(getByText('Projects')).toBeTruthy();

        // Wait for async project load and re-render
        await waitFor(
            () => {
                expect(getByText('App One')).toBeTruthy();
            },
            { timeout: 10000 }
        );
    }, 15000);

    // Test: navigates when Add button is pressed
    it('navigates to AddEditProject on add button press', () => {
        storage.getProjects.mockResolvedValue([]);

        const { getByTestId } = render(<HomeScreen navigation={navigation} />);

        fireEvent.press(getByTestId('addButton'));
        expect(navigation.navigate).toHaveBeenCalledWith('AddEditProject');
    });

    // Test: shows empty state when no projects
    it('shows empty state message', async () => {
        storage.getProjects.mockResolvedValue([]);

        const { getByText } = render(<HomeScreen navigation={navigation} />);

        await waitFor(
            () => {
                expect(getByText('No projects found')).toBeTruthy();
            },
            { timeout: 10000 }
        );
    }, 15000);
});
