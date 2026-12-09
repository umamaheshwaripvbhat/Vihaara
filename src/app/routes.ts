import { createBrowserRouter, Navigate } from 'react-router';
import { createElement } from 'react';

import SplashScreen from './screens/SplashScreen';
import AuthScreen from './screens/AuthScreen';
import PermissionScreen from './screens/PermissionScreen';
import InterestsScreen from './screens/InterestsScreen';
import AppLayout from './screens/AppLayout';
import HomeScreen from './screens/HomeScreen';
import ExploreScreen from './screens/ExploreScreen';
import MapScreen from './screens/MapScreen';
import SavedScreen from './screens/SavedScreen';
import ProfileScreen from './screens/ProfileScreen';
import PlaceDetailsScreen from './screens/PlaceDetailsScreen';
import TransportScreen from './screens/TransportScreen';
import NavigationScreen from './screens/NavigationScreen';
import ReviewScreen from './screens/ReviewScreen';

const redirectTo = (to: string) => createElement(Navigate, { to, replace: true });

export const router = createBrowserRouter([
  { index: true,  element: redirectTo('/splash') },
  { path: '/splash',                     Component: SplashScreen       },
  { path: '/auth',                       Component: AuthScreen          },
  { path: '/onboarding/permission',      Component: PermissionScreen    },
  { path: '/onboarding/interests',       Component: InterestsScreen     },
  {
    path: '/app',
    Component: AppLayout,
    children: [
      { index: true, element: redirectTo('/app/home') },
      { path: 'home',    Component: HomeScreen    },
      { path: 'explore', Component: ExploreScreen },
      { path: 'map',     Component: MapScreen     },
      { path: 'saved',   Component: SavedScreen   },
      { path: 'profile', Component: ProfileScreen },
    ],
  },
  { path: '/place/:id',      Component: PlaceDetailsScreen },
  { path: '/transport/:id',  Component: TransportScreen    },
  { path: '/navigation/:id', Component: NavigationScreen   },
  { path: '/review/:id',     Component: ReviewScreen       },
  { path: '*',               element: redirectTo('/splash') },
]);
