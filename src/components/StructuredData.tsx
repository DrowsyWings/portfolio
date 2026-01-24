import { useEffect } from 'react';

interface BlogPostStructuredData {
  type: 'BlogPosting';
  title: string;
  description: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  url: string;
  image?: string;
  keywords?: string[];
}

interface WebsiteStructuredData {
  type: 'Website';
  name: string;
  description: string;
  url: string;
}

interface PersonStructuredData {
  type: 'Person';
  name: string;
  url: string;
  jobTitle?: string;
  description?: string;
  sameAs?: string[];
}

type StructuredDataProps =
  | BlogPostStructuredData
  | WebsiteStructuredData
  | PersonStructuredData;

const StructuredData: React.FC<StructuredDataProps> = (props) => {
  useEffect(() => {
    let structuredData: any = {
      '@context': 'https://schema.org',
    };

    if (props.type === 'BlogPosting') {
      structuredData = {
        ...structuredData,
        '@type': 'BlogPosting',
        headline: props.title,
        description: props.description,
        author: {
          '@type': 'Person',
          name: props.author,
        },
        datePublished: props.datePublished,
        dateModified: props.dateModified || props.datePublished,
        url: props.url,
        ...(props.image && { image: props.image }),
        ...(props.keywords && { keywords: props.keywords.join(', ') }),
      };
    } else if (props.type === 'Website') {
      structuredData = {
        ...structuredData,
        '@type': 'WebSite',
        name: props.name,
        description: props.description,
        url: props.url,
      };
    } else if (props.type === 'Person') {
      structuredData = {
        ...structuredData,
        '@type': 'Person',
        name: props.name,
        url: props.url,
        ...(props.jobTitle && { jobTitle: props.jobTitle }),
        ...(props.description && { description: props.description }),
        ...(props.sameAs && { sameAs: props.sameAs }),
      };
    }

    const existingScript = document.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.querySelector('script[type="application/ld+json"]');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [props]);

  return null;
};

export default StructuredData;