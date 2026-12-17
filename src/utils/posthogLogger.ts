import { SeverityNumber } from '@opentelemetry/api-logs';
import { OTLPLogExporter } from '@opentelemetry/exporter-logs-otlp-http';
import { resourceFromAttributes } from '@opentelemetry/resources';
import {
  BatchLogRecordProcessor,
  LoggerProvider,
} from '@opentelemetry/sdk-logs';

const posthogToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;

if (
  (!posthogToken || !posthogHost) &&
  process.env.NODE_ENV !== 'production'
) {
  console.warn(
    'NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN and NEXT_PUBLIC_POSTHOG_HOST variables required by PostHog logs are missing or un-configured, this causes logs to be silently missed. This warning stops appearing once both are configured',
  );
}

const loggerProvider =
  posthogToken && posthogHost
    ? new LoggerProvider({
        resource: resourceFromAttributes({
          'service.name': 'adamdrake-site-blog',
        }),
        processors: [
          new BatchLogRecordProcessor({
            exporter: new OTLPLogExporter({
              url: `${posthogHost}/i/v1/logs`,
              headers: {
                Authorization: `Bearer ${posthogToken}`,
                'Content-Type': 'application/json',
              },
              timeoutMillis: 2000,
            }),
          }),
        ],
      })
    : null;

const logger = loggerProvider?.getLogger('posthog-logs') ?? null;

type LogAttributes = Record<string, string | number | boolean | undefined>;

const emit = (
  severityNumber: SeverityNumber,
  severityText: string,
  body: string,
  attributes: LogAttributes,
) => {
  try {
    logger?.emit({ body, severityNumber, severityText, attributes });
  } catch {}
};

export const logInfo = (body: string, attributes: LogAttributes = {}) =>
  emit(SeverityNumber.INFO, 'INFO', body, attributes);

export const logError = (body: string, attributes: LogAttributes = {}) =>
  emit(SeverityNumber.ERROR, 'ERROR', body, attributes);

export const flushPostHogLogs = async () => {
  if (!loggerProvider) return;

  try {
    await Promise.race([
      loggerProvider.forceFlush(),
      new Promise((resolve) => setTimeout(resolve, 2000)),
    ]);
  } catch {}
};
