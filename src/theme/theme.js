export const theme = {
    colors: {
        primary: '#2563EB', // Vibrant Blue
        secondary: '#10B981', // Emerald Green
        darkBlue: '#1E293B', // Slate 800
        background: '#F8FAFC', // Slate 50
        card: '#FFFFFF',
        textPrimary: '#0F172A', // Slate 900
        textSecondary: '#64748B', // Slate 500
        border: '#E2E8F0', // Slate 200
        error: '#EF4444', // Red 500
        success: '#22C55E', // Green 500
        warning: '#F59E0B', // Amber 500
        info: '#3B82F6', // Blue 500
        neutral: '#94A3B8', // Slate 400
    },
    spacing: {
        xs: 4,
        s: 8,
        m: 16,
        l: 24,
        xl: 32,
        xxl: 48,
    },
    typography: {
        headlineLarge: {
            fontSize: 32,
            fontWeight: '800',
            letterSpacing: -0.5,
        },
        headlineMedium: {
            fontSize: 24,
            fontWeight: '700',
            letterSpacing: -0.25,
        },
        title: {
            fontSize: 18,
            fontWeight: '600',
        },
        body: {
            fontSize: 16,
            fontWeight: '400',
            lineHeight: 24,
        },
        caption: {
            fontSize: 14,
            fontWeight: '500',
        },
        small: {
            fontSize: 12,
            fontWeight: '500',
        },
    },
    borderRadius: {
        small: 6,
        medium: 12,
        large: 20,
        full: 9999,
    },
    shadows: {
        small: {
            shadowColor: '#64748B',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 2,
            elevation: 1,
        },
        medium: {
            shadowColor: '#64748B',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 6,
            elevation: 3,
        },
        large: {
            shadowColor: '#64748B',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.1,
            shadowRadius: 15,
            elevation: 5,
        },
    },
};
