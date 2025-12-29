import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/ur/docs',
    component: ComponentCreator('/ur/docs', '083'),
    routes: [
      {
        path: '/ur/docs',
        component: ComponentCreator('/ur/docs', '92e'),
        routes: [
          {
            path: '/ur/docs',
            component: ComponentCreator('/ur/docs', '830'),
            routes: [
              {
                path: '/ur/docs/digital-twin/',
                component: ComponentCreator('/ur/docs/digital-twin/', 'fdb'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/digital-twin/chapter-1-digital-twins',
                component: ComponentCreator('/ur/docs/digital-twin/chapter-1-digital-twins', '011'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/digital-twin/chapter-2-gazebo-sim',
                component: ComponentCreator('/ur/docs/digital-twin/chapter-2-gazebo-sim', 'b2c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/digital-twin/chapter-3-unity-env',
                component: ComponentCreator('/ur/docs/digital-twin/chapter-3-unity-env', '81c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/digital-twin/chapter-4-sensor-sim',
                component: ComponentCreator('/ur/docs/digital-twin/chapter-4-sensor-sim', '5fb'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/intro',
                component: ComponentCreator('/ur/docs/intro', '7af'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/perception/',
                component: ComponentCreator('/ur/docs/perception/', '5c0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/perception/chapter-1-intro-perception',
                component: ComponentCreator('/ur/docs/perception/chapter-1-intro-perception', '477'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/perception/chapter-2-vision-systems',
                component: ComponentCreator('/ur/docs/perception/chapter-2-vision-systems', '4b7'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/perception/chapter-3-sensor-fusion',
                component: ComponentCreator('/ur/docs/perception/chapter-3-sensor-fusion', 'cd1'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/ros2/',
                component: ComponentCreator('/ur/docs/ros2/', '64a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/ros2/chapter-1-intro-ros2',
                component: ComponentCreator('/ur/docs/ros2/chapter-1-intro-ros2', '5eb'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/ros2/chapter-2-nodes-integration',
                component: ComponentCreator('/ur/docs/ros2/chapter-2-nodes-integration', 'f9d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/ros2/chapter-3-urdf-modeling',
                component: ComponentCreator('/ur/docs/ros2/chapter-3-urdf-modeling', 'cf2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/vision-language-action/',
                component: ComponentCreator('/ur/docs/vision-language-action/', '094'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/vision-language-action/chapter-1-voice-to-action',
                component: ComponentCreator('/ur/docs/vision-language-action/chapter-1-voice-to-action', '4d9'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/vision-language-action/chapter-2-cognitive-planning',
                component: ComponentCreator('/ur/docs/vision-language-action/chapter-2-cognitive-planning', 'b85'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/ur/docs/vision-language-action/chapter-3-autonomous-humanoid',
                component: ComponentCreator('/ur/docs/vision-language-action/chapter-3-autonomous-humanoid', '6ec'),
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
    path: '/ur/',
    component: ComponentCreator('/ur/', '3f1'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
