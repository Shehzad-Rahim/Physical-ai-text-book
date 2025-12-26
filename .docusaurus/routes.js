import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/Physical-ai-text-book/__docusaurus/debug',
    component: ComponentCreator('/Physical-ai-text-book/__docusaurus/debug', 'b18'),
    exact: true
  },
  {
    path: '/Physical-ai-text-book/__docusaurus/debug/config',
    component: ComponentCreator('/Physical-ai-text-book/__docusaurus/debug/config', 'd66'),
    exact: true
  },
  {
    path: '/Physical-ai-text-book/__docusaurus/debug/content',
    component: ComponentCreator('/Physical-ai-text-book/__docusaurus/debug/content', '4d2'),
    exact: true
  },
  {
    path: '/Physical-ai-text-book/__docusaurus/debug/globalData',
    component: ComponentCreator('/Physical-ai-text-book/__docusaurus/debug/globalData', '488'),
    exact: true
  },
  {
    path: '/Physical-ai-text-book/__docusaurus/debug/metadata',
    component: ComponentCreator('/Physical-ai-text-book/__docusaurus/debug/metadata', '5a5'),
    exact: true
  },
  {
    path: '/Physical-ai-text-book/__docusaurus/debug/registry',
    component: ComponentCreator('/Physical-ai-text-book/__docusaurus/debug/registry', 'c8f'),
    exact: true
  },
  {
    path: '/Physical-ai-text-book/__docusaurus/debug/routes',
    component: ComponentCreator('/Physical-ai-text-book/__docusaurus/debug/routes', '64f'),
    exact: true
  },
  {
    path: '/Physical-ai-text-book/docs',
    component: ComponentCreator('/Physical-ai-text-book/docs', '8a3'),
    routes: [
      {
        path: '/Physical-ai-text-book/docs',
        component: ComponentCreator('/Physical-ai-text-book/docs', 'b66'),
        routes: [
          {
            path: '/Physical-ai-text-book/docs',
            component: ComponentCreator('/Physical-ai-text-book/docs', 'c7c'),
            routes: [
              {
                path: '/Physical-ai-text-book/docs/intro',
                component: ComponentCreator('/Physical-ai-text-book/docs/intro', 'e42'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/docs/planning-decision-making/',
                component: ComponentCreator('/Physical-ai-text-book/docs/planning-decision-making/', '684'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/docs/planning-decision-making/decision-making-ai-agents',
                component: ComponentCreator('/Physical-ai-text-book/docs/planning-decision-making/decision-making-ai-agents', 'c46'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/docs/planning-decision-making/introduction-to-robot-planning',
                component: ComponentCreator('/Physical-ai-text-book/docs/planning-decision-making/introduction-to-robot-planning', 'f70'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/docs/planning-decision-making/motion-planning-trajectory-generation',
                component: ComponentCreator('/Physical-ai-text-book/docs/planning-decision-making/motion-planning-trajectory-generation', '926'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/docs/ros2/',
                component: ComponentCreator('/Physical-ai-text-book/docs/ros2/', '27f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/docs/ros2/chapter-1-intro-ros2',
                component: ComponentCreator('/Physical-ai-text-book/docs/ros2/chapter-1-intro-ros2', '74d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/docs/ros2/chapter-2-nodes-integration',
                component: ComponentCreator('/Physical-ai-text-book/docs/ros2/chapter-2-nodes-integration', 'f01'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Physical-ai-text-book/docs/ros2/chapter-3-urdf-modeling',
                component: ComponentCreator('/Physical-ai-text-book/docs/ros2/chapter-3-urdf-modeling', '85d'),
                exact: true,
                sidebar: "tutorialSidebar"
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
    path: '*',
    component: ComponentCreator('*'),
  },
];
