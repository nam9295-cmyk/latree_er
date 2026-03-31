import Header from '../../components/Header';
import HeroSection from '../../components/HeroSection';
import CategoryGrid from '../../components/CategoryGrid';
import GalleryGrid from '../../components/GalleryGrid';
import Footer from '../../components/Footer';
import { useAcademy } from '../../context/AcademyContext';

function HomePage() {
  const { bundle, currentExhibition, publicArtworks, publishedExhibitions, isLoading, error } = useAcademy();

  const exhibitionArtworks = currentExhibition
    ? publicArtworks.filter((artwork) => artwork.exhibitionId === currentExhibition.id)
    : publicArtworks;
  const displayArtworks = exhibitionArtworks.length > 0 ? exhibitionArtworks : publicArtworks;
  const heroImage = currentExhibition?.coverImageUrl || displayArtworks[0]?.imageUrl || bundle.settings.logoImageUrl;

  return (
    <div className="min-h-screen bg-background">
      <Header academyName={bundle.settings.academyName} />
      <main>
        <HeroSection
          academyName={bundle.settings.academyName}
          introduction={bundle.settings.introduction}
          exhibition={currentExhibition}
          coverImage={heroImage}
        />
        <CategoryGrid exhibitions={publishedExhibitions} artworkCount={publicArtworks.length} />
        <GalleryGrid
          artworks={displayArtworks}
          settings={bundle.settings}
          exhibitionTitle={currentExhibition?.title}
        />
        {error ? (
          <div className="mx-auto max-w-7xl px-6 pb-10 text-sm text-red-700">
            {error}
          </div>
        ) : null}
        {isLoading ? (
          <div className="px-6 pb-12 text-center text-sm text-on-surface-variant">데이터를 불러오는 중입니다.</div>
        ) : null}
      </main>
      <Footer settings={bundle.settings} />
    </div>
  );
}

export default HomePage;
