export default [
  {
    name: 'Insert project name here',
    date: '01/01/2025',
    type: 'Project type',
    description: 'Brief description of the project.',
    images: [
      {
        src: require('@/assets/images/example_of_an_image.jpg'),
        alt: 'Image alt text (for accessibility)',
        caption: 'Goes beneath the image',
      },
    ],
    details:
      'Full write-up of project here<br><br><i>HTML tags work in this section</i>',
    links: [
      {
        url: 'https://www.jakewelch.design',
        text: '↳ Relevant links here',
      },
    ],
  },
  // Add more project objects here
];
