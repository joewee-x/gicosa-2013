import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig.js';

function useDocumentTitle(title) {
  useEffect(() => {
    document.title = `${title} | ${SITE_CONFIG.name}`;
  }, [title]);
}

export default useDocumentTitle;
