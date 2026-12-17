import React from 'react';
import Head from 'next/head';

import { SITE_NAME } from 'constants/constants';
import PageContainer from 'layouts/PageContainer';
import { Contact } from 'components/contact/Contact';

function ContactIndex() {
  return (
    <>
      <Head>
        <title>{SITE_NAME} | Contact</title>
      </Head>
      <PageContainer maxWidth="1000px">
        <Contact />
      </PageContainer>
    </>
  );
}

export default ContactIndex;
