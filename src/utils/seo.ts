import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

export function useDocumentMeta(title: string, description?: string) {
  useEffect(() => {
    const fullTitle =
      title === siteConfig.seo.defaultTitle
        ? title
        : siteConfig.seo.titleTemplate.replace('%s', title);
    document.title = fullTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}
