// Mock AsyncStorage for all tests
jest.mock('@react-native-async-storage/async-storage', () =>
    require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Mock SafeAreaContext — provides safe area insets for layout
jest.mock('react-native-safe-area-context', () => {
    const inset = { top: 0, right: 0, bottom: 0, left: 0 };
    return {
        SafeAreaProvider: jest.fn(({ children }) => children),
        SafeAreaConsumer: jest.fn(({ children }) => children(inset)),
        useSafeAreaInsets: jest.fn(() => inset),
        SafeAreaView: jest.fn(({ children }) => children),
    };
});

// Mock React Navigation hooks
jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({
        navigate: jest.fn(),
        goBack: jest.fn(),
        setOptions: jest.fn(),
    }),
    useRoute: () => ({ params: {} }),
    useFocusEffect: jest.fn(),
}));

// Mock Expo Vector Icons
jest.mock('@expo/vector-icons', () => ({
    Ionicons: 'Ionicons',
}));

// Mock uuid to return deterministic IDs in tests
jest.mock('uuid', () => ({
    v4: () => 'test-uuid-1234',
}));

// Mock react-native-get-random-values (required by uuid)
jest.mock('react-native-get-random-values', () => {});
