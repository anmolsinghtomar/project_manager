import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ProjectCard from '../components/ProjectCard';

describe('ProjectCard', () => {
    const mockProject = {
        id: '1',
        name: 'Test Project',
        description: 'A test description for the project',
        status: 'Active',
        startDate: '2024-01-15T00:00:00.000Z',
        techStack: { frontend: 'React Native', backend: 'Node.js' },
        tasks: [
            { title: 'Task 1', completed: true },
            { title: 'Task 2', completed: false },
        ],
    };

    // Test: all key details render on the card
    it('renders project name, description, and status', () => {
        const { getByText } = render(<ProjectCard project={mockProject} />);

        expect(getByText('Test Project')).toBeTruthy();
        expect(getByText('A test description for the project')).toBeTruthy();
        expect(getByText('Active')).toBeTruthy();
    });

    // Test: tech stack displays with pipe separator
    it('renders tech stack correctly', () => {
        const { getByText } = render(<ProjectCard project={mockProject} />);

        expect(getByText('React Native | Node.js')).toBeTruthy();
    });

    // Test: progress bar shows correct percentage
    it('renders task progress percentage', () => {
        const { getByText } = render(<ProjectCard project={mockProject} />);

        // 1 of 2 completed = 50%
        expect(getByText('50%')).toBeTruthy();
    });

    // Test: card tap triggers navigation callback
    it('calls onPress when card is pressed', () => {
        const onPressMock = jest.fn();
        const { getByText } = render(<ProjectCard project={mockProject} onPress={onPressMock} />);

        fireEvent.press(getByText('Test Project'));
        expect(onPressMock).toHaveBeenCalledTimes(1);
    });

    // Test: card without tasks doesn't show progress section
    it('hides progress bar when no tasks exist', () => {
        const noTaskProject = { ...mockProject, tasks: [] };
        const { queryByText } = render(<ProjectCard project={noTaskProject} />);

        expect(queryByText('%')).toBeNull();
    });
});
