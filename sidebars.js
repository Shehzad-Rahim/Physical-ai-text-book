// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'The Robotic Nervous System (ROS 2)',
      items: [
        'ros2/index',
        'ros2/chapter-1-intro-ros2',
        'ros2/chapter-2-nodes-integration',
        'ros2/chapter-3-urdf-modeling'
      ],
    },
    {
      type: 'category',
      label: 'Planning & Decision-Making for Physical AI',
      items: [
        'planning-decision-making/index',
        'planning-decision-making/introduction-to-robot-planning',
        'planning-decision-making/motion-planning-trajectory-generation',
        'planning-decision-making/decision-making-ai-agents'
      ],
    },
    {
      type: 'category',
      label: 'Vision-Language-Action (VLA)',
      items: [
        'vision-language-action/index',
        'vision-language-action/chapter-1-voice-to-action',
        'vision-language-action/chapter-2-cognitive-planning',
        'vision-language-action/chapter-3-autonomous-humanoid'
      ],
    },
  ],
};

export default sidebars;