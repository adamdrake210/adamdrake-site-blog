import React from 'react';
import Head from 'next/head';

type Props = {
  id: string;
  data: object;
};

export const JsonLd = ({ id, data }: Props) => (
  <Head>
    <script
      key={`jsonld-${id}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  </Head>
);
