import { BlogArticle, Product } from '../types';

export interface PageSEOConfig {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article' | 'product';
  robots?: string;
  structuredData?: Record<string, unknown>;
}

export const DEFAULT_SEO: PageSEOConfig = {
  title: 'Crumb Club – Artisan Eggless Cake & Bento Catalogue',
  description:
    'Explore Crumb Club’s 100% eggless custom cake, Korean bento, and signature celebration catalogue. Zero fondant. Enquire directly at aarshpt2@gmail.com.',
  path: '/',
  type: 'website',
};

export const CATEGORY_SEO: Record<string, { title: string; description: string; path: string }> = {
  all: {
    title: 'Shop Artisan Eggless Cakes & Desserts | Crumb Club',
    description:
      'Browse fresh zero-fondant birthday cakes, Korean bento cakes, brownies, and luxury gift boxes crafted with Valrhona chocolate and real butter.',
    path: '/cakes',
  },
  bestsellers: {
    title: 'Bestselling Birthday & Viral Cakes | Crumb Club',
    description:
      'Discover Crumb Club’s top-rated bestselling cakes including Cherry Bomb, Certified Lover Girl Heart, and Biscoff Lotus Meltdown with chilled delivery.',
    path: '/bestsellers',
  },
  'new-drops': {
    title: 'New & Limited Drop Designer Cakes | Crumb Club',
    description:
      'Shop small-batch limited edition designer cakes baked fresh daily in our pastry lab. Order before each seasonal drop sells out.',
    path: '/new-drops',
  },
  bento: {
    title: 'Korean Bento Cakes Online (Custom Messages) | Crumb Club',
    description:
      'Order viral 350g Korean bento cakes in sugarcane boxes with custom piped messages, wooden cutlery, and express chilled delivery.',
    path: '/bento-cakes',
  },
  birthday: {
    title: 'Artisan Birthday Cakes Delivered Fresh | Crumb Club',
    description:
      'Celebrate with 100% eggless birthday cakes featuring Lambeth piping, fresh berry chantilly, and Valrhona dark chocolate. Same-day chilled slots.',
    path: '/birthday-cakes',
  },
  celebration: {
    title: 'Luxury Celebration & Party Cakes | Crumb Club',
    description:
      'Statement centerpiece cakes for graduations, anniversaries, and milestones. Hand-piped buttercream designs baked fresh within 48 hours.',
    path: '/celebration-cakes',
  },
  brownies: {
    title: 'Fudge Brownie Gift Boxes (Eggless) | Crumb Club',
    description:
      'Order molten Belgian dark chocolate sea salt fudge brownie boxes with crackly tops and zero dry sponge. Perfect for gifting or solo treats.',
    path: '/fudge-brownies',
  },
  gifting: {
    title: 'Luxury Cake Gift Boxes & Hampers | Crumb Club',
    description:
      'Send curated cake gift hampers with mini heart cakes, dried florals, vintage candles, and handwritten letterpress notes for any occasion.',
    path: '/cake-gift-boxes',
  },
};

const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertCanonical = (url: string) => {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
};

const upsertDynamicJsonLd = (data?: Record<string, unknown>) => {
  const scriptId = 'crumb-dynamic-jsonld';
  const existing = document.getElementById(scriptId);
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
};

export const applyPageSEO = (config: PageSEOConfig, pushUrl = true) => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const cleanPath = config.path.startsWith('/') ? config.path : `/${config.path}`;
  const fullUrl = `${window.location.origin}${cleanPath}`;

  document.title = config.title;
  upsertMeta('name', 'description', config.description);
  upsertMeta('name', 'robots', config.robots || 'index, follow');
  upsertMeta('property', 'og:title', config.title);
  upsertMeta('property', 'og:description', config.description);
  upsertMeta('property', 'og:type', config.type === 'article' ? 'article' : 'website');
  upsertMeta('property', 'og:url', fullUrl);
  upsertMeta('name', 'twitter:title', config.title);
  upsertMeta('name', 'twitter:description', config.description);
  upsertCanonical(fullUrl);
  upsertDynamicJsonLd(config.structuredData);

  if (pushUrl && window.location.pathname !== cleanPath) {
    try {
      window.history.pushState({ path: cleanPath }, '', cleanPath);
    } catch {
      // Ignore history errors in restricted iframe sandboxes
    }
  }
};

export const buildProductSEO = (product: Product): PageSEOConfig => {
  const shortTitle = `${product.name} – Eggless Cake | Crumb Club`;
  const title = shortTitle.length <= 62 ? shortTitle : `${product.name} | Crumb Club`;
  const description = `${product.description.slice(0, 128).trim()} Order fresh from Crumb Club.`;
  return {
    title,
    description,
    path: `/cakes/${product.slug}`,
    type: 'product',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: product.image,
      brand: {
        '@type': 'Brand',
        name: 'Crumb Club',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: product.rating,
        reviewCount: product.reviewsCount,
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: product.priceINR,
        availability: product.inStock
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      },
    },
  };
};

export const buildArticleSEO = (article: BlogArticle): PageSEOConfig => {
  const titleMap: Record<string, string> = {
    'why-choose-crumb-club': 'Why Choose Crumb Club? Zero-Fondant Cakes | Crumb Club',
    'how-cakes-bring-joy': 'How Cakes Bring Joy & Shared Memory | Crumb Club',
    'which-cake-is-the-best': 'Which Cake Is the Best? Tasting Guide | Crumb Club',
  };
  const title = titleMap[article.slug] || `${article.title.slice(0, 45)} | Crumb Club`;
  return {
    title,
    description: article.excerpt.slice(0, 158),
    path: `/journal/${article.slug}`,
    type: 'article',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.excerpt,
      author: {
        '@type': 'Person',
        name: article.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Crumb Club',
      },
      datePublished: '2026-12-10',
      mainEntityOfPage: `/journal/${article.slug}`,
    },
  };
};
