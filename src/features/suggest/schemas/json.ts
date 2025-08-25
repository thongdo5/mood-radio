export const musicSchema = {
  name: 'music_response',
  schema: {
    type: 'object',
    properties: {
      type: { const: 'music' },
      mood: { type: 'string' },
      recommendations: {
        type: 'array',
        minItems: 1,
        items: {
          type: 'object',
          additionalProperties: false,
          properties: {
            title: { type: 'string' },
            artist: { type: 'string' },
          },
          required: ['title', 'artist'],
        },
      },
    },
    required: ['type', 'mood', 'recommendations'],
    additionalProperties: false,
  },
} as const;

export const quoteSchema = {
  name: 'quote_response',
  schema: {
    type: 'object',
    properties: {
      type: { const: 'quote' },
      mood: { type: 'string' },
      author: { type: 'string' },
      content: { type: 'string' },
    },
    required: ['type', 'mood', 'author', 'content'],
    additionalProperties: false,
  },
} as const;
