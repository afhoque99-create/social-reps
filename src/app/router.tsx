import { createHashRouter, Navigate } from 'react-router'
import { TodayScreen } from '../features/today/TodayScreen'
import { AppShell } from './AppShell'
import { Loading, NotFound, RouteError } from './RouteError'

// Hash routing keeps every screen at /social-reps/ on GitHub Pages (no server rewrites needed).
// Today ships in the main bundle; every other screen loads on demand (and is precached for offline).
export const router = createHashRouter([
  {
    path: '/install',
    ErrorBoundary: RouteError,
    lazy: { Component: async () => (await import('./InstallGuide')).InstallGuide },
  },
  {
    path: '/',
    Component: AppShell,
    ErrorBoundary: RouteError,
    HydrateFallback: Loading,
    children: [
      { index: true, element: <Navigate to="/today" replace /> },
      { path: 'today', Component: TodayScreen },
      {
        path: 'practice',
        lazy: {
          Component: async () =>
            (await import('../features/practice/PracticeScreen')).PracticeScreen,
        },
      },
      {
        path: 'log',
        lazy: { Component: async () => (await import('../features/log/LogScreen')).LogScreen },
      },
      {
        path: 'learn',
        lazy: {
          Component: async () => (await import('../features/learn/LearnScreen')).LearnScreen,
        },
      },
      {
        path: 'progress',
        lazy: {
          Component: async () =>
            (await import('../features/progress/ProgressScreen')).ProgressScreen,
        },
      },
      {
        path: 'settings',
        lazy: {
          Component: async () =>
            (await import('../features/settings/SettingsScreen')).SettingsScreen,
        },
      },
      {
        path: 'settings/device-check',
        lazy: {
          Component: async () =>
            (await import('../features/devcheck/DeviceCheckScreen')).DeviceCheckScreen,
        },
      },
      { path: '*', Component: NotFound },
    ],
  },
])
