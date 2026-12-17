import { Configuration, OpenAIApi } from 'openai';
import { NextApiRequest, NextApiResponse } from 'next';
import { captureLlmGeneration } from 'utils/posthogServer';
import { flushPostHogLogs, logError, logInfo } from 'utils/posthogLogger';

const configuration = new Configuration({
  apiKey: process.env.OPEN_AI_API_KEY,
});
const openai = new OpenAIApi(configuration);

/* eslint-disable import/no-anonymous-default-export */
export default async (req: NextApiRequest, res: NextApiResponse) => {
  const { prompt } = req.body ?? {};
  const startTime = Date.now();
  const generationBase = {
    model: 'text-davinci-003',
    provider: 'openai',
    spanName: 'create_blog_post',
    input: [{ role: 'user', content: prompt }],
    requestUrl: 'https://api.openai.com/v1/completions',
    temperature: 0.86,
    maxTokens: 420,
  };

  try {
    const openAiResponse = await openai.createCompletion({
      model: 'text-davinci-003',
      prompt,
      max_tokens: 420,
      temperature: 0.86,
      top_p: 1,
      n: 1,
    });
    const blogText = openAiResponse.data.choices[0].text;

    await captureLlmGeneration({
      ...generationBase,
      output: [{ role: 'assistant', content: blogText }],
      inputTokens: openAiResponse.data.usage?.prompt_tokens,
      outputTokens: openAiResponse.data.usage?.completion_tokens,
      latencySeconds: (Date.now() - startTime) / 1000,
      httpStatus: openAiResponse.status,
    });

    logInfo('create_blog_post completed', {
      route: '/api/openai/createBlogPost',
      model: 'text-davinci-003',
      latency_seconds: (Date.now() - startTime) / 1000,
      http_status: openAiResponse.status,
    });
    await flushPostHogLogs();

    return res.status(200).json({ blogText });
  } catch (error: any) {
    await captureLlmGeneration({
      ...generationBase,
      output: [],
      latencySeconds: (Date.now() - startTime) / 1000,
      httpStatus: error.response?.status,
      error: error.message || error.toString(),
    });

    logError('create_blog_post failed', {
      route: '/api/openai/createBlogPost',
      model: 'text-davinci-003',
      latency_seconds: (Date.now() - startTime) / 1000,
      http_status: error.response?.status,
    });
    await flushPostHogLogs();

    return res.status(500).json({ error: error.message || error.toString() });
  }
};
