import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { MantineProvider } from '@mantine/core';
import { DefaultSeo } from 'next-seo';
import { AnimatePresence } from 'framer-motion';
import Router from 'next/router';
import NProgress from 'nprogress';

import { useEffect } from 'react';
import type { AppProps } from 'next/app';
import { SleekLineCursor } from 'components/common/SleekLineCursor';
import { ErrorBoundary } from 'components/common/ErrorBoundary';
import '@mantine/core/styles.css';
import '@mantine/code-highlight/styles.css';
import { theme } from 'styles/theme';
import 'styles/index.css';
import { NightModeProvider } from 'context/NightModeContext';
import { logConsoleGreeting } from 'utils/consoleGreeting';
import {
  SELFIE_IMAGE,
  SITE_DESCRIPTION,
  SITE_DOMAIN,
  SITE_NAME,
  TWITTER_HANDLE,
} from 'constants/constants';
import { JsonLd } from 'components/common/seo/JsonLd';
import { personSchema, websiteSchema } from 'utils/structuredData';

const queryClient = new QueryClient();

Router.events.on('routeChangeStart', url => {
  NProgress.start();
});

Router.events.on('routeChangeComplete', () => NProgress.done());

Router.events.on('routeChangeError', () => NProgress.done());
NProgress.configure({ showSpinner: false });

function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    logConsoleGreeting();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <DefaultSeo
        description={SITE_DESCRIPTION}
        openGraph={{
          type: 'website',
          url: SITE_DOMAIN,
          siteName: SITE_NAME,
          title: SITE_NAME,
          description: SITE_DESCRIPTION,
          images: [{ url: SELFIE_IMAGE, alt: SITE_NAME }],
        }}
        twitter={{ handle: TWITTER_HANDLE, cardType: 'summary' }}
      />
      <JsonLd id="person" data={personSchema} />
      <JsonLd id="website" data={websiteSchema} />
      <MantineProvider defaultColorScheme="light" theme={theme}>
        <NightModeProvider>
          {/*<SleekLineCursor trails={15} />*/}
          <ErrorBoundary>
            <AnimatePresence mode="wait">
              <Component {...pageProps} />
            </AnimatePresence>
          </ErrorBoundary>
        </NightModeProvider>
      </MantineProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default MyApp;
