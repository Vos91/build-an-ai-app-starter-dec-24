'use server';

import { generateObject } from 'ai';
import { openai } from '@ai-sdk/openai';
import { z } from 'zod';

export const generateSummary = async (comments: any[]) => {
  const result = await generateObject({
    model: openai('gpt-4o'),
    prompt: `Please summarise the following comments.
    ---
    Comments:
    ${JSON.stringify(comments)}
    ---
    Translate the summary to Dutch. Return both the original summary and the Dutch translation in the response.
`,
    schema: z.object({
      headline: z
        .string()
        .describe('The headline of the summary. Max 5 words.'),
      context: z
        .string()
        .describe(
          'What is the relevant context that prompted discussion. Max 4 sentences.'
        ),
      discussionPoints: z
        .string()
        .describe('What are the key discussion points? Max 4 sentences.'),
      takeaways: z
        .string()
        .describe(
          'What are the key takeaways / next steps? Include names. Max 4 sentences.'
        ),
      headline_nl: z.string().describe('Dutch translation of the headline.'),
      context_nl: z.string().describe('Dutch translation of the context.'),
      discussionPoints_nl: z
        .string()
        .describe('Dutch translation of the discussion points.'),
      takeaways_nl: z.string().describe('Dutch translation of the takeaways.'),
    }),
  });
  return result.object;
};
