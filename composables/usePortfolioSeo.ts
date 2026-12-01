export const portfolioOrigin = 'https://florent-huitric.fr'
export function usePortfolioSeo(title: string, description: string, path = '/', nodes: Record<string, unknown>[] = []) {
  const url = portfolioOrigin + path
  useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogUrl: url, ogType: 'website', ogLocale: 'fr_FR', ogSiteName: 'Florent Huitric · Astren Orison', ogImage: portfolioOrigin + '/social/portfolio.png', ogImageWidth: 1200, ogImageHeight: 630, ogImageAlt: 'Florent Huitric — développeur web freelance en Bretagne et à distance, univers Astren Orison', twitterCard: 'summary_large_image', twitterTitle: title, twitterDescription: description, twitterImage: portfolioOrigin + '/social/portfolio.png', robots: 'index, follow, max-image-preview:large' })
  useHead({ link: [{ rel: 'canonical', href: url }], script: [{ key: 'portfolio-structured-data', type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'Person', '@id': portfolioOrigin + '/#florent', name: 'Florent Huitric', alternateName: 'Astren Orison', url: portfolioOrigin, jobTitle: 'Développeur web freelance', description: 'Développeur web fullstack en Bretagne et à distance : Laravel, Vue, Nuxt, React et applications web.', sameAs: ['https://github.com/FlorentHuitric', 'https://www.linkedin.com/in/florent-huitric-1616aa93/'], knowsAbout: ['Développement web', 'Laravel', 'Vue.js', 'Nuxt', 'React', 'TypeScript', 'GraphQL'] },
    { '@type': 'WebSite', '@id': portfolioOrigin + '/#website', url: portfolioOrigin, name: 'Florent Huitric · Astren Orison', inLanguage: 'fr-FR', publisher: { '@id': portfolioOrigin + '/#florent' } },
    { '@type': 'WebPage', '@id': url + '#webpage', url, name: title, description, inLanguage: 'fr-FR', isPartOf: { '@id': portfolioOrigin + '/#website' }, about: { '@id': portfolioOrigin + '/#florent' } },
    ...nodes
  ] }).replace(/</g, '\\u003c') }] })
}
