/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { JOURNAL_ARTICLES, type CoffeeOffering } from './data/hokaiData';
import { applyPageSeo, buildArticleSeo, buildHomepageSeo } from './utils/seo';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandStorySection } from './components/BrandStorySection';
import { CoffeeCollectionSection } from './components/CoffeeCollectionSection';
import { ArtOfCoffeeSection } from './components/ArtOfCoffeeSection';
import { CoffeeOriginsSection } from './components/CoffeeOriginsSection';
import { JournalSection } from './components/JournalSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { CoffeeDossierModal } from './components/CoffeeDossierModal';
import { WorldAtelierModal } from './components/WorldAtelierModal';
import { BlogArticlePage } from './components/BlogArticlePage';

function getNormalizedPath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    getNormalizedPath(window.location.pathname),
  );
  const [selectedCoffee, setSelectedCoffee] = useState<CoffeeOffering | null>(null);
  const [worldModalOpen, setWorldModalOpen] = useState(false);

  const activeArticle =
    JOURNAL_ARTICLES.find((article) => article.urlPath === currentPath) ?? null;

  // Sync browser back/forward history navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(getNormalizedPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Dynamically update document title, meta description, OpenGraph, canonical URL, and JSON-LD per page
  useEffect(() => {
    if (activeArticle) {
      applyPageSeo(buildArticleSeo(activeArticle));
    } else {
      applyPageSeo(buildHomepageSeo());
    }
  }, [activeArticle]);

  const navigate = useCallback((target: string) => {
    const [rawPath, hash] = target.split('#');
    const nextPath = getNormalizedPath(rawPath || '/');

    if (nextPath !== getNormalizedPath(window.location.pathname)) {
      const fullUrl = hash ? `${nextPath}#${hash}` : nextPath;
      window.history.pushState(null, '', fullUrl);
      setCurrentPath(nextPath);
    } else if (hash) {
      window.history.replaceState(null, '', `${nextPath}#${hash}`);
    }

    if (hash) {
      // Wait a tick if switching pages so target section mounts before smooth scroll
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#151515] text-[#211713]">
        <Navbar
          onOpenWorld={() => setWorldModalOpen(true)}
          onNavigate={navigate}
          solidBackground={Boolean(activeArticle)}
        />

        <main>
          {activeArticle ? (
            <BlogArticlePage
              article={activeArticle}
              onNavigate={navigate}
              onOpenWorld={() => setWorldModalOpen(true)}
            />
          ) : (
            <>
              <HeroSection />
              <BrandStorySection />
              <CoffeeCollectionSection onSelectCoffee={setSelectedCoffee} />
              <ArtOfCoffeeSection />
              <CoffeeOriginsSection />
              <JournalSection onNavigate={navigate} />
              <FinalCtaSection onExploreWorld={() => setWorldModalOpen(true)} />
            </>
          )}
        </main>

        <Footer
          onOpenWorld={() => setWorldModalOpen(true)}
          onNavigate={navigate}
        />

        <CoffeeDossierModal
          coffee={selectedCoffee}
          onClose={() => setSelectedCoffee(null)}
          onRequestTasting={() => setWorldModalOpen(true)}
        />

        <WorldAtelierModal
          open={worldModalOpen}
          onClose={() => setWorldModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
