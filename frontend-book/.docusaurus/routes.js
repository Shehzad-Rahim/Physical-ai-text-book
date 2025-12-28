import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/Physical-ai-text-book/ur/docs',
    component: ComponentCreator('/Physical-ai-text-book/ur/docs', '956'),
    routes: [
      {
        path: '/Physical-ai-text-book/ur/docs',
        component: ComponentCreator('/Physical-ai-text-book/ur/docs', 'd31'),
        routes: [
          {
            path: '/Physical-ai-text-book/ur/docs',
            component: ComponentCreator('/Physical-ai-text-book/ur/docs', 'c80'),
            routes: [
              {
                path: '/Physical-ai-text-book/ur/docs/digital-twin/',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/digital-twin/', '674'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/digital-twin/chapter-1-digital-twins',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/digital-twin/chapter-1-digital-twins', 'f7f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/digital-twin/chapter-2-gazebo-sim',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/digital-twin/chapter-2-gazebo-sim', '4a1'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/digital-twin/chapter-3-unity-env',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/digital-twin/chapter-3-unity-env', 'a41'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/digital-twin/chapter-4-sensor-sim',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/digital-twin/chapter-4-sensor-sim', '9ae'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/intro',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/intro', 'b08'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/perception/',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/perception/', '3d2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/perception/chapter-1-intro-perception',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/perception/chapter-1-intro-perception', '06c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/perception/chapter-2-vision-systems',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/perception/chapter-2-vision-systems', '0f9'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/perception/chapter-3-sensor-fusion',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/perception/chapter-3-sensor-fusion', '68c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/ros2/',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/ros2/', 'f66'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/ros2/chapter-1-intro-ros2',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/ros2/chapter-1-intro-ros2', 'daf'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/ros2/chapter-2-nodes-integration',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/ros2/chapter-2-nodes-integration', '24e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/ros2/chapter-3-urdf-modeling',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/ros2/chapter-3-urdf-modeling', '232'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/vision-language-action/',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/vision-language-action/', '018'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/vision-language-action/chapter-1-voice-to-action',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/vision-language-action/chapter-1-voice-to-action', '676'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/vision-language-action/chapter-2-cognitive-planning',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/vision-language-action/chapter-2-cognitive-planning', 'f99'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/ur/docs/vision-language-action/chapter-3-autonomous-humanoid',
                component: ComponentCreator('/Physical-ai-text-book/ur/docs/vision-language-action/chapter-3-autonomous-humanoid', 'ece'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/Physical-ai-text-book/ur/',
    component: ComponentCreator('/Physical-ai-text-book/ur/', 'c28'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
