import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import AddEditProjectScreen from '../screens/AddEditProjectScreen';
import { storage } from '../services/storage';

// Mock storage module
jest.mock('../services/storage', () => ({
    storage: {
        saveProject: jest.fn(),
        updateProject: jest.fn(),
    },
}));

const navigation = {
    navigate: jest.fn(),
    goBack: jest.fn(),
    setOptions: jest.fn(),
};

const route = { params: {} };

describe('AddEditProjectScreen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    // Test: form renders correctly for new project
    it("renders with 'New Project' header and form fields", () => {
        const { getByText, getByPlaceholderText } = render(
            <AddEditProjectScreen navigation={navigation} route={route} />
        );

        expect(getByText('New Project')).toBeTruthy();
        expect(getByPlaceholderText('e.g. Portfolio Website')).toBeTruthy();
        expect(getByPlaceholderText('e.g. React Native, Next.js')).toBeTruthy();
    });

    // Test: save is blocked when required fields are empty
    it('does not save when required fields are missing', () => {
        const { getByText } = render(
            <AddEditProjectScreen navigation={navigation} route={route} />
        );

        fireEvent.press(getByText('Save'));

        expect(storage.saveProject).not.toHaveBeenCalled();
        expect(navigation.goBack).not.toHaveBeenCalled();
    });

    // Test: saves project and navigates back when valid
    it('saves project with valid data and navigates back', async () => {
        storage.saveProject.mockResolvedValue({});

        const { getByPlaceholderText, getByText } = render(
            <AddEditProjectScreen navigation={navigation} route={route} />
        );

        fireEvent.changeText(getByPlaceholderText('e.g. Portfolio Website'), 'My New App');
        fireEvent.changeText(getByPlaceholderText('e.g. React Native, Next.js'), 'React Native');

        fireEvent.press(getByText('Save'));

        await waitFor(() => {
            expect(storage.saveProject).toHaveBeenCalledWith(
                expect.objectContaining({
                    name: 'My New App',
                    techStack: expect.objectContaining({ frontend: 'React Native' }),
                })
            );
            expect(navigation.goBack).toHaveBeenCalled();
        });
    });
});
