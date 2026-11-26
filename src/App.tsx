import {MotionConfig} from 'motion/react';
import {useMemo, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {LocationBookingSection} from './components/LocationBookingSection';
import {Navbar} from './components/Navbar';
import {OverviewSection} from './components/OverviewSection';
import {ReviewsSection} from './components/ReviewsSection';
import {
  INITIAL_REVIEWS,
  ReviewItem,
  calculateReviewStats,
} from './utils/workshopLogic';

export default function App() {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [selectedService, setSelectedService] = useState<string>(
    'Servis Berkala & Tune-Up',
  );

  const stats = useMemo(() => calculateReviewStats(reviews), [reviews]);

  const scrollToReservation = (serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    const target = document.getElementById('reservasi');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleAddReview = (newReview: ReviewItem) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0B0C] text-[#F4F3EF]">
        <Navbar onReserveClick={() => scrollToReservation()} />

        <main>
          <HeroSection onReserveClick={() => scrollToReservation()} />
          <OverviewSection
            averageRating={stats.average}
            totalReviews={stats.total}
            onSelectService={(serviceName) => scrollToReservation(serviceName)}
          />
          <AboutSection />
          <ReviewsSection
            reviews={reviews}
            stats={stats}
            onAddReview={handleAddReview}
          />
          <LocationBookingSection selectedService={selectedService} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
