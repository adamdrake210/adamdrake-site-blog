import React from 'react';
import { NextSeo } from 'next-seo';

import { SITE_DOMAIN, SITE_NAME } from 'constants/constants';
import { PageMetaEntry } from 'constants/pageMeta';
import { profilePageSchema } from 'utils/structuredData';
import { JsonLd } from './JsonLd';

type Props = PageMetaEntry & { noindex?: boolean };

export const PageMeta = ({
  title,
  description,
  path,
  isProfilePage,
  noindex,
}: Props) => {
  const url = path === '/' ? SITE_DOMAIN : `${SITE_DOMAIN}${path}`;
  const fullTitle = `${SITE_NAME} | ${title}`;

  return (
    <>
      <NextSeo
        title={fullTitle}
        description={description}
        canonical={url}
        noindex={noindex}
        nofollow={noindex}
        openGraph={{ url, title: fullTitle, description }}
      />
      {isProfilePage && (
        <JsonLd id="profile-page" data={profilePageSchema(url, fullTitle)} />
      )}
    </>
  );
};
