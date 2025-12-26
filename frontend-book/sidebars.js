// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',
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