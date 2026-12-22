export type FieldStory = {
  id: string;
  category: string;
  classification: string;
  title: string;
  summary: string;
  sections: readonly {
    heading: string;
    text: string;
  }[];
};

export const fieldStories: readonly FieldStory[] = [
  {
    id: 'a-trail-beyond-the-signal',
    category: 'Conservation',
    classification: 'Illustrative scenario',
    title: 'A trail beyond the signal',
    summary:
      'Imagine a conservation team monitoring conditions along a field trail, where mobile coverage is unreliable but observations still need to be recorded.',
    sections: [
      {
        heading: 'Before heading out',
        text: 'The team prepares a custom observation form for recording trail conditions, vegetation, erosion, and locations. While a connection is available, they configure Formulus and download the app bundle to their devices.',
      },
      {
        heading: 'Collect where the work happens',
        text: 'Along the trail, the team can record observations, add notes, and attach photographs where appropriate. Formulus stores the observations and attachments locally, so collecting does not depend on continuous mobile coverage.',
      },
      {
        heading: 'Reconnect when you can',
        text: 'Back within reach of a connection, the team can synchronize its saved observations and attachments with its configured Synkronus server. The records can then be reviewed or exported for further analysis.',
      },
    ],
  },
];
