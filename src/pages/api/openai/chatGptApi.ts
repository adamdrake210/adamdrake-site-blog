import { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';
import { captureLlmGeneration } from 'utils/posthogServer';
import { flushPostHogLogs, logError, logInfo } from 'utils/posthogLogger';

const chatGptUrl = 'https://api.openai.com/v1/chat/completions';

/* eslint-disable import/no-anonymous-default-export */
export default async (req: NextApiRequest, res: NextApiResponse) => {
  const { message } = req.body ?? {};
  const startTime = Date.now();
  const generationBase = {
    model: 'gpt-4',
    provider: 'openai',
    spanName: 'chat_gpt',
    input: [{ role: 'user', content: message }],
    requestUrl: chatGptUrl,
    maxTokens: 420,
  };

  try {

    const response = await axios.post(
      chatGptUrl,
      {
        model: 'gpt-4',
        messages: [
          {
            role: 'user',
            content: message,
          },
        ],
        max_tokens: 420,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPEN_AI_API_KEY}`,
          'Content-Type': 'application/json',
        },
      },
    );

    const { data } = response;

    await captureLlmGeneration({
      ...generationBase,
      output: [
        { role: 'assistant', content: data.choices[0].message.content },
      ],
      inputTokens: data.usage?.prompt_tokens,
      outputTokens: data.usage?.completion_tokens,
      latencySeconds: (Date.now() - startTime) / 1000,
      httpStatus: response.status,
    });

    logInfo('chat_gpt completed', {
      route: '/api/openai/chatGptApi',
      model: 'gpt-4',
      latency_seconds: (Date.now() - startTime) / 1000,
      http_status: response.status,
    });
    await flushPostHogLogs();

    return res.status(200).json({ message: data.choices[0].message.content });
  } catch (error: any) {
    await captureLlmGeneration({
      ...generationBase,
      output: [],
      latencySeconds: (Date.now() - startTime) / 1000,
      httpStatus: error.response?.status,
      error: error.message || error.toString(),
    });

    logError('chat_gpt failed', {
      route: '/api/openai/chatGptApi',
      model: 'gpt-4',
      latency_seconds: (Date.now() - startTime) / 1000,
      http_status: error.response?.status,
    });
    await flushPostHogLogs();

    return res.status(500).json({ error: error.message || error.toString() });
  }
};
