import { randomUUID } from 'crypto';
import { PostHog } from 'posthog-node';

const posthogToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;

if (!posthogToken && process.env.NODE_ENV !== 'production') {
  console.warn(
    'NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured',
  );
}

const posthogServer = posthogToken
  ? new PostHog(posthogToken, {
      host: posthogHost,
      flushAt: 1,
      flushInterval: 0,
      requestTimeout: 2000,
      fetchRetryCount: 0,
      privacyMode: false,
    })
  : null;

type LlmGenerationCapture = {
  model: string;
  provider: string;
  spanName: string;
  input: unknown;
  output: unknown;
  inputTokens?: number;
  outputTokens?: number;
  latencySeconds: number;
  httpStatus?: number;
  requestUrl?: string;
  temperature?: number;
  maxTokens?: number;
  error?: string;
};

export const captureLlmGeneration = async ({
  model,
  provider,
  spanName,
  input,
  output,
  inputTokens,
  outputTokens,
  latencySeconds,
  httpStatus,
  requestUrl,
  temperature,
  maxTokens,
  error,
}: LlmGenerationCapture) => {
  if (!posthogServer) return;

  try {
    posthogServer.captureAi({
      distinctId: randomUUID(),
      event: '$ai_generation',
      properties: {
        $process_person_profile: false,
        $ai_trace_id: randomUUID(),
        $ai_session_id: null,
        $ai_span_name: spanName,
        $ai_model: model,
        $ai_provider: provider,
        $ai_input: input,
        $ai_output_choices: output,
        $ai_input_tokens: inputTokens,
        $ai_output_tokens: outputTokens,
        $ai_latency: latencySeconds,
        $ai_http_status: httpStatus,
        $ai_request_url: requestUrl,
        $ai_temperature: temperature,
        $ai_max_tokens: maxTokens,
        $ai_is_error: error !== undefined,
        $ai_error: error,
      },
    });
    await posthogServer.flush().catch(() => {});
  } catch {}
};
