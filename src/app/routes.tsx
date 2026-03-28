import { createBrowserRouter, Navigate } from "react-router";
import { MainLayout } from "./layouts/main-layout";
import { CameraTab } from "./screens/tabs/camera-tab";
import { MapTab } from "./screens/tabs/map-tab";
import { AudioTab } from "./screens/tabs/audio-tab";
import { TimelineTab } from "./screens/tabs/timeline-tab";
import { ProfileScreen } from "./screens/profile-screen";
import { AudioDetailScreen } from "./screens/audio-detail-screen";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/app/camera" replace />,
    errorElement: <Navigate to="/app/camera" replace />,
  },
  {
    path: "/app",
    element: <MainLayout />,
    errorElement: <Navigate to="/app/camera" replace />,
    children: [
      {
        index: true,
        element: <Navigate to="/app/camera" replace />,
      },
      {
        path: "camera",
        element: <CameraTab />,
      },
      {
        path: "map",
        element: <MapTab />,
      },
      {
        path: "audio",
        element: <AudioTab />,
      },
      {
        path: "timeline",
        element: <TimelineTab />,
      },
      {
        path: "*",
        element: <Navigate to="/app/camera" replace />,
      },
    ],
  },
  {
    path: "/profile",
    element: <ProfileScreen />,
    errorElement: <Navigate to="/app/camera" replace />,
  },
  {
    path: "/audio/:id",
    element: <AudioDetailScreen />,
    errorElement: <Navigate to="/app/camera" replace />,
  },
  {
    path: "*",
    element: <Navigate to="/app/camera" replace />,
  },
]);
