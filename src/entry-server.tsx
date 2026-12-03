import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppLayout } from './App';
import { PROJECTS } from './data/projects';
import { PROFILE } from './data/profile';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  ogImage: string;
}

const SITE_URL = 'https://davidwblock.com';

export function getRoutes(): RouteMeta[] {
  const baseRoutes: RouteMeta[] = [
    {
      path: '/',
      title: 'David W. Block — Senior Creative Technologist, AI Evaluation & 3D Technical Artist',
      description: PROFILE.summary,
      ogImage: `${SITE_URL}/media/banners/digital.png`,
    },
    {
      path: '/digital',
      title: 'Digital — Unreal Engine, 3D & Interactive Dev | David W Block',
      description:
        'Real-time Unreal Engine environments, VR sequences, hard-surface CAD in Plasticity, ZBrush sculpting, and interactive prototypes by David W Block.',
      ogImage: `${SITE_URL}/media/banners/digital.png`,
    },
    {
      path: '/physical',
      title: 'Physical — Installations, Sculpture & Spatial Hardware | David W Block',
      description:
        'Museum-scale physical installations at Mercer Labs NYC, Roy Nachum collaborations, TV Chair, and one of the earliest Google Cardboard VR apps in the App Store.',
      ogImage: `${SITE_URL}/media/projects/mercer-labs-physical/01.jpg`,
    },
    {
      path: '/photo',
      title: 'Photography — Live Music, Sports & Editorial | David W Block',
      description: PROFILE.photographyNote,
      ogImage: `${SITE_URL}/media/banners/photo.png`,
    },
    {
      path: '/about',
      title: 'About & Contact — David W Block (BLOCKHEAD)',
      description: `${PROFILE.summary} Contact: ${PROFILE.email}`,
      ogImage: `${SITE_URL}/media/brand/david-avatar-2026.jpg`,
    },
  ];

  const projectRoutes: RouteMeta[] = PROJECTS.map((p) => ({
    path: `/project/${p.slug}`,
    title: `${p.title} — ${p.collection} | David W Block`,
    description: p.description,
    ogImage: p.cover ? `${SITE_URL}${p.cover}` : `${SITE_URL}/media/banners/digital.png`,
  }));

  return [...baseRoutes, ...projectRoutes];
}

export function renderRoute(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppLayout />
      </StaticRouter>
    </StrictMode>
  );
}
