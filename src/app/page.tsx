import { HomePageContent } from '@/features/home/components/home-page-content';
import { SiteFooter } from '@/shared/components/layout/site-footer';
import { SiteHeader } from '@/shared/components/layout/site-header';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <HomePageContent />
      <SiteFooter />
    </>
  );
}
