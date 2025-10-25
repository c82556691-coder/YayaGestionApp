import { configureGenkit } from '@google-cloud/genkit';
import { dotprompt, generate } from '@google-cloud/genkit/ai';
import { googleAI } from '@google-cloud/genkit/ai/googleai';

configureGenkit({
  plugins: [googleAI()],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});

export const generateSalesReport = async (data: string, length: 'short' | 'medium' | 'long') => {
  const prompt = dotprompt({
    template: `
Analyze the following sales data and provide a ${length} summary with strategic insights:

Sales Data:
{{data}}

Please provide:
1. Key performance indicators
2. Trends and patterns
3. Recommendations for improvement
4. Future projections
    `,
    input: { data },
  });

  const result = await generate({
    prompt,
    model: googleAI('gemini-1.5-flash'),
  });

  return result.text();
};
