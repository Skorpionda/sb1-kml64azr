import { useEffect } from 'react';

interface SchemaProps {
  type: 'organization' | 'service' | 'event' | 'product' | 'review' | 'article';
  data: any;
}

export default function SchemaMarkup({ type, data }: SchemaProps) {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(getSchemaData(type, data));
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [type, data]);

  return null;
}

function getSchemaData(type: string, data: any) {
  switch (type) {
    case 'organization':
      return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Menestyksen Tekijät',
        url: 'https://menestyksentekijat.fi',
        logo: 'https://menestyksentekijat.fi/logo.png',
        description: 'Menestyksen Tekijät® on kattava valmennus- ja treenipalvelu kilpaurheilijoille ja kunnianhimoisille harrastajille.',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Helsinkinkatu 15',
          addressLocality: 'Helsinki',
          postalCode: '00100',
          addressCountry: 'FI',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+358-40-123-4567',
          contactType: 'Customer Service',
          email: 'info@menestyksentekijat.fi',
          availableLanguage: 'Finnish',
        },
        sameAs: [
          'https://facebook.com/menestyksentekijat',
          'https://instagram.com/menestyksentekijat',
          'https://linkedin.com/company/menestyksentekijat',
        ],
      };

    case 'service':
      return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: data.name,
        description: data.description,
        provider: {
          '@type': 'Organization',
          name: 'Menestyksen Tekijät',
        },
        areaServed: 'Helsinki, Finland',
        serviceType: data.serviceType,
      };

    case 'event':
      return {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: data.title,
        description: data.description,
        startDate: data.start_date,
        endDate: data.end_date,
        location: {
          '@type': 'Place',
          name: data.location,
          address: data.location,
        },
        organizer: {
          '@type': 'Organization',
          name: 'Menestyksen Tekijät',
        },
        offers: {
          '@type': 'Offer',
          price: data.price,
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
        },
      };

    case 'product':
      return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: data.name,
        description: data.description,
        image: data.image_url,
        offers: {
          '@type': 'Offer',
          price: data.price,
          priceCurrency: 'EUR',
          availability: data.in_stock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        },
        brand: {
          '@type': 'Brand',
          name: 'Menestyksen Tekijät',
        },
      };

    case 'review':
      return {
        '@context': 'https://schema.org',
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: data.client_name,
        },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: data.rating,
          bestRating: 5,
        },
        reviewBody: data.content,
        itemReviewed: {
          '@type': 'Organization',
          name: 'Menestyksen Tekijät',
        },
      };

    case 'article':
      return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: data.title,
        description: data.excerpt,
        author: {
          '@type': 'Person',
          name: data.author,
        },
        datePublished: data.published_at,
        publisher: {
          '@type': 'Organization',
          name: 'Menestyksen Tekijät',
        },
        image: data.image_url,
      };

    default:
      return {};
  }
}
