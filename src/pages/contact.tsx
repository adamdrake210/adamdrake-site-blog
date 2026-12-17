import React from 'react';

import PageContainer from 'layouts/PageContainer';
import { Contact } from 'components/contact/Contact';
import { PageMeta } from 'components/common/seo/PageMeta';
import { PAGE_META } from 'constants/pageMeta';

function ContactIndex() {
  return (
    <>
      <PageMeta {...PAGE_META.contact} />
      <PageContainer maxWidth="1000px">
        <Contact />
      </PageContainer>
    </>
  );
}

export default ContactIndex;
