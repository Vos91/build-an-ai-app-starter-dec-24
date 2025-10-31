import { generateObject } from 'ai';
import { openai } from '@ai-sdk/openai';
import supportRequests from './support_requests.json';
import { z } from 'zod';
import React from 'react';

export default async function Page() {
  const result = await generateObject({
    model: openai('gpt-4o-mini'),
    prompt:
      'Classify the following support requests. Also take date into account\n\n' +
      JSON.stringify(supportRequests),
    schema: z.object({
      request: z.string(),
      category: z.enum([
        'billing',
        'product_issues',
        'enterprise_sales',
        'account_issues',
        'product_feedback',
      ]),
      urgency: z.enum(['low', 'medium', 'high']),
    }),
    output: 'array',
  });

  // Ensure result.object is an array
  const items: Array<{
    request: string;
    category: string;
    urgency: string;
  }> = Array.isArray(result.object) ? result.object : [];

  return (
    <main className='p-8'>
      <h1 className='text-2xl font-bold mb-4'>
        Support Request Classification
      </h1>
      <ul className='space-y-4'>
        {items
          .sort(
            (a, b) =>
              (b.urgency === 'high' ? 3 : b.urgency === 'medium' ? 2 : 1) -
              (a.urgency === 'high' ? 3 : a.urgency === 'medium' ? 2 : 1)
          )
          .map((item, idx) => (
            <li key={idx} className='border rounded p-4'>
              <div>
                <strong>Request:</strong> {item.request}
              </div>
              <div></div>
              <div></div>
              <div>
                <strong>Category:</strong> {item.category}
              </div>
              <div>
                <strong>Urgency:</strong>{' '}
                <span
                  style={{
                    color:
                      item.urgency === 'high'
                        ? 'red'
                        : item.urgency === 'medium'
                        ? 'orange'
                        : 'green',
                    fontWeight: 'bold',
                  }}
                >
                  {item.urgency}
                </span>
              </div>
            </li>
          ))}
      </ul>
    </main>
  );
}
