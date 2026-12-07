import type { APIRoute } from 'astro';
import { nearbyAttractions } from '../data/nearbyAttractions';

const paths = [
  '/', '/status/', '/parking/', '/night-view/', '/nearby/', '/suao-attractions/', '/credits/',
  ...nearbyAttractions.map(({ slug }) => `/nearby/${slug}/`),
];

export const GET: APIRoute = ({ site }) => {
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`);
  return new Response(
    ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>'].join('\n'),
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
