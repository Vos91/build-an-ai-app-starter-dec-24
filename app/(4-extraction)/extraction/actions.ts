'use server';

import { generateObject } from 'ai';
import { openai } from '@ai-sdk/openai';
import { z } from 'zod';

export const extractAppointment = async (input: string) => {
  const result = await generateObject({
    model: openai('gpt-4o-mini'),
    prompt: 'Extract appointment info for the following input: ' + input,
    schema: z.object({
      title: z.string(),
      startTime: z.string().nullable(),
      endTime: z.string().nullable(),
      attendees: z.array(z.string()).nullable(),
      location: z.string().nullable(),
      date: z.string(),
    }),
  });
  return result.object;
};
