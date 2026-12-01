import { HeroNew } from "../components/HeroNew";
import { AboutGroup } from "../components/AboutGroup";
import { BusinessDirections } from "../components/BusinessDirections";
import { BrandsPortfolio } from "../components/BrandsPortfolio";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { KeyStats } from "../components/KeyStats";
import { HomeSections, HomeTimeline, HomeCareersContact } from "../components/HomeExtras";
import { SectionDivider, RouteTransition } from "../components/BrandDecor";
import { PageLayout } from "../components/PageLayout";

export function HomePage() {
  return (
    <PageLayout
      showContact
      title="Nobel Group — производство, дистрибуция и логистика продуктов питания"
      description="Nobel Group объединяет компании в сфере производства, импорта, дистрибуции, международной торговли и логистики продуктов питания в Узбекистане и Центральной Азии."
    >
      <HeroNew />
      <KeyStats />
      <SectionDivider mark="diamond" />
      <AboutGroup />
      <HomeSections />
      <RouteTransition label="НАПРАВЛЕНИЯ БИЗНЕСА" />
      <BusinessDirections limit={6} showAllLink />
      <BrandsPortfolio />
      <WhyChooseUs />
      <HomeTimeline />
      <HomeCareersContact />
      <SectionDivider mark="hex" />
    </PageLayout>
  );
}
