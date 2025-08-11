import { ProfileSection } from '@/components/profile-section'
import { HeroSection } from '@/components/hero-section'
import { NewsSection } from '@/components/news-section'
import { PublicationsSection } from '@/components/publications-section'
import { SoftwareSection } from '@/components/software-section'

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Left Column - Profile (Fixed on Desktop, Stacks on Mobile) */}
      <div className="w-full md:w-80 md:flex-shrink-0 md:fixed md:top-8 md:left-24 md:h-screen md:overflow-y-auto">
        <ProfileSection />
      </div>

      {/* Right Column - Main Content (Scrollable) */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <HeroSection />
          <NewsSection />
          <PublicationsSection />
          <SoftwareSection />
        </div>
      </div>
    </div>
  )
}
