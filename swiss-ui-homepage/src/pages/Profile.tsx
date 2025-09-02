import React from "react";
import ProfilePhoto from "../components/ProfilePhoto";
import SocialLinks from "../components/SocialLinks";
import BrandStatementCard from "../components/BrandStatementCard";
import JourneyCard from "../components/JourneyCard";
import AchievementsCard from "../components/AchievementsCard";
import ExpertiseCard from "../components/ExpertiseCard";

export default function Profile() {
  return (
    <main className="min-h-screen bg-white px-8 md:px-24 py-16 flex flex-col gap-12">
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
        <div className="md:col-span-1 flex flex-col gap-6">
          <ProfilePhoto />
          <SocialLinks />
        </div>
        <div className="md:col-span-2 flex flex-col gap-8">
          <BrandStatementCard />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <JourneyCard />
            <AchievementsCard />
            <ExpertiseCard />
          </div>
        </div>
      </section>
    </main>
  );
}
