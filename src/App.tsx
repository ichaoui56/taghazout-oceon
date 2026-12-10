import Link from "next/link";
import Nav from "./components/Nav";
import ScrollFilm from "./components/ScrollFilm";
import ScrollMotion from "./components/ScrollMotion";
import SurfPackagesSection from "./components/SurfPackagesSection";
import SurfLessonsSection from "./components/SurfLessonsSection";
import ActivitiesAdventuresSection from "./components/ActivitiesAdventuresSection";
import TeamMembersSection from "./components/TeamMembersSection";
import BlogSection from "./components/BlogSection";
import WhyChooseUs from "./components/WhyChooseUs";
import GoogleReviews from "./components/GoogleReviews";
import FinalCallToAction from "./components/FinalCallToAction";
import PageLoader from "./components/PageLoader";
import type { Activity } from "./activities";
import type { BlogPost } from "./blogs";
import type { Locale } from "./i18n";
import type { GoogleReviewsData } from "./server/google-reviews";
import ExperienceGallery from "./components/ExperienceGallery";
import HeroPresentation from "./components/HeroPresentation";
import AboutOceanSection from "./components/AboutOceanSection";
import type { HeroPresentationSettings } from "./hero-presentation";
import type { SurfPackage } from "./surf-packages";
import type { SurfLesson } from "./surf-lessons";
import type { ExperienceGalleryEntry } from "./experience-gallery";
import type { HomepageSectionsSettings } from "./homepage-sections";
import BackToTop from "./components/BackToTop";

export default function App({ activities, posts, locale, reviews, heroPresentation, experienceGallery, homepageSections, surfPackages, surfLessons }: { activities: Activity[]; posts: BlogPost[]; locale: Locale; reviews: GoogleReviewsData | null; heroPresentation: HeroPresentationSettings; experienceGallery: ExperienceGalleryEntry[] | null; homepageSections: HomepageSectionsSettings; surfPackages: SurfPackage[]; surfLessons: SurfLesson[] }) {
  return (
    <>
      <PageLoader />
      <Link
        href="#ocean-experience"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to the content
      </Link>
      <Nav />
      <BackToTop locale={locale} />
      <main>
        <ScrollFilm locale={locale} />
        <ScrollMotion>
          <HeroPresentation locale={locale} settings={heroPresentation} />
          <SurfPackagesSection locale={locale} packages={surfPackages} />
          <div className="surf-section-transition" aria-hidden="true" />
          <SurfLessonsSection lessons={surfLessons.filter((lesson) => lesson.published && lesson.showOnHomepage).slice(0, 3)} locale={locale} />
          <div className="surf-section-transition" aria-hidden="true" />
          <ActivitiesAdventuresSection activities={activities} locale={locale} />
          <div className="surf-section-transition" aria-hidden="true" />
          <ExperienceGallery activities={activities} entries={experienceGallery} locale={locale} />
          <AboutOceanSection locale={locale} settings={homepageSections.about} />
          <TeamMembersSection locale={locale} settings={homepageSections.team} />
          <div className="surf-section-transition" aria-hidden="true" />
          <div className="surf-section-transition" aria-hidden="true" />
          <BlogSection locale={locale} posts={posts} settings={homepageSections.oceanLog} />
          <div className="surf-section-transition" aria-hidden="true" />
          <div className="surf-section-transition" aria-hidden="true" />
          <GoogleReviews data={reviews} locale={locale} />
          <WhyChooseUs locale={locale} />
        </ScrollMotion>
        <FinalCallToAction locale={locale} />
      </main>
    </>
  );
}
