import { Pathnames } from 'next-intl/navigation';

export const locales = ['ru', 'ro'] as const;

export const pathnames = {
    '/': '/',
    '/#FAQ': {
        ro: '/#FAQ',
        ru: '/#FAQ',
    },
} satisfies Pathnames<typeof locales>;

// Use the default: `always`
export const localePrefix = undefined;

export type AppPathnames = keyof typeof pathnames;
