import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/Physical-ai-text-book/__docusaurus/debug',
    component: ComponentCreator('/Physical-ai-text-book/__docusaurus/debug', '72e'),
    exact: true
  },
  {
    path: '/Physical-ai-text-book/__docusaurus/debug/config',
    component: ComponentCreator('/Physical-ai-text-book/__docusaurus/debug/config', '32b'),
    exact: true
  },
  {
    path: '/Physical-ai-text-book/__docusaurus/debug/content',
    component: ComponentCreator('/Physical-ai-text-book/__docusaurus/debug/content', '692'),
    exact: true
  },
  {
    path: '/Physical-ai-text-book/__docusaurus/debug/globalData',
    component: ComponentCreator('/Physical-ai-text-book/__docusaurus/debug/globalData', 'fdc'),
    exact: true
  },
  {
    path: '/Physical-ai-text-book/__docusaurus/debug/metadata',
    component: ComponentCreator('/Physical-ai-text-book/__docusaurus/debug/metadata', '71f'),
    exact: true
  },
  {
    path: '/Physical-ai-text-book/__docusaurus/debug/registry',
    component: ComponentCreator('/Physical-ai-text-book/__docusaurus/debug/registry', 'c3e'),
    exact: true
  },
  {
    path: '/Physical-ai-text-book/__docusaurus/debug/routes',
    component: ComponentCreator('/Physical-ai-text-book/__docusaurus/debug/routes', '2a8'),
    exact: true
  },
  {
    path: '/Physical-ai-text-book/docs',
    component: ComponentCreator('/Physical-ai-text-book/docs', '9d9'),
    routes: [
      {
        path: '/Physical-ai-text-book/docs',
        component: ComponentCreator('/Physical-ai-text-book/docs', '8b2'),
        routes: [
          {
            path: '/Physical-ai-text-book/docs',
            component: ComponentCreator('/Physical-ai-text-book/docs', 'e49'),
            routes: [
              {
                path: '/Physical-ai-text-book/docs/digital-twin/',
                component: ComponentCreator('/Physical-ai-text-book/docs/digital-twin/', '1cc'),
                exact: true
              },
              {
                path: '/Physical-ai-text-book/docs/digital-twin/chapter-1-digital-twins',
                component: ComponentCreator('/Physical-ai-text-book/docs/digital-twin/chapter-1-digital-twins', '1cf'),
                exact: true
              },
              {
                path: '/Physical-ai-text-book/docs/digital-twin/chapter-2-gazebo-sim',
                component: ComponentCreator('/Physical-ai-text-book/docs/digital-twin/chapter-2-gazebo-sim', 'd8b'),
                exact: true
              },
              {
                path: '/Physical-ai-text-book/docs/digital-twin/chapter-3-unity-env',
                component: ComponentCreator('/Physical-ai-text-book/docs/digital-twin/chapter-3-unity-env', '067'),
                exact: true
              },
              {
                path: '/Physical-ai-text-book/docs/digital-twin/chapter-4-sensor-sim',
                component: ComponentCreator('/Physical-ai-text-book/docs/digital-twin/chapter-4-sensor-sim', 'b8d'),
                exact: true
              },
              {
                path: '/Physical-ai-text-book/docs/intro',
                component: ComponentCreator('/Physical-ai-text-book/docs/intro', 'e42'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/docs/perception/',
                component: ComponentCreator('/Physical-ai-text-book/docs/perception/', 'f5a'),
                exact: true
              },
              {
                path: '/Physical-ai-text-book/docs/perception/chapter-1-intro-perception',
                component: ComponentCreator('/Physical-ai-text-book/docs/perception/chapter-1-intro-perception', '7b3'),
                exact: true
              },
              {
                path: '/Physical-ai-text-book/docs/perception/chapter-2-vision-systems',
                component: ComponentCreator('/Physical-ai-text-book/docs/perception/chapter-2-vision-systems', 'f3a'),
                exact: true
              },
              {
                path: '/Physical-ai-text-book/docs/perception/chapter-3-sensor-fusion',
                component: ComponentCreator('/Physical-ai-text-book/docs/perception/chapter-3-sensor-fusion', '58a'),
                exact: true
              },
              {
                path: '/Physical-ai-text-book/docs/ros2/',
                component: ComponentCreator('/Physical-ai-text-book/docs/ros2/', 'd34'),
                exact: true
              },
              {
                path: '/Physical-ai-text-book/docs/ros2/chapter-1-intro-ros2',
                component: ComponentCreator('/Physical-ai-text-book/docs/ros2/chapter-1-intro-ros2', '572'),
                exact: true
              },
              {
                path: '/Physical-ai-text-book/docs/ros2/chapter-2-nodes-integration',
                component: ComponentCreator('/Physical-ai-text-book/docs/ros2/chapter-2-nodes-integration', '2dd'),
                exact: true
              },
              {
                path: '/Physical-ai-text-book/docs/ros2/chapter-3-urdf-modeling',
                component: ComponentCreator('/Physical-ai-text-book/docs/ros2/chapter-3-urdf-modeling', '803'),
                exact: true
              },
              {
                path: '/Physical-ai-text-book/docs/vision-language-action/',
                component: ComponentCreator('/Physical-ai-text-book/docs/vision-language-action/', '92c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/docs/vision-language-action/chapter-1-voice-to-action',
                component: ComponentCreator('/Physical-ai-text-book/docs/vision-language-action/chapter-1-voice-to-action', '378'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/docs/vision-language-action/chapter-2-cognitive-planning',
                component: ComponentCreator('/Physical-ai-text-book/docs/vision-language-action/chapter-2-cognitive-planning', '90c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/docs/vision-language-action/chapter-3-autonomous-humanoid',
                component: ComponentCreator('/Physical-ai-text-book/docs/vision-language-action/chapter-3-autonomous-humanoid', '900'),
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
    path: '/Physical-ai-text-book/',
    component: ComponentCreator('/Physical-ai-text-book/', '2e2'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
