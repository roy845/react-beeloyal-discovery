import { useState, useRef } from "react";
import { Search, X } from "lucide-react";
import { discoveryMockData } from "../../data/discoveryMockData";
import CasinoCard from "../../components/discovery/CasinoCard";
import GameCard from "../../components/discovery/GameCard";
import PromotionCard from "../../components/discovery/PromotionCard";
import SportEventCard from "../../components/discovery/SportEventCard";
import TournamentCard from "../../components/discovery/TournamentCard";
import SectionHeader from "../../components/discovery/SectionHeader";
import type { SportRegion } from "../../types/discovery.types";
import MainLayout from "../../components/layout/MainLayout";
import { useDarkMode } from "../../hooks/useDarKMode";

const Discovery = () => {
  const [selectedRegion, setSelectedRegion] = useState<SportRegion>("All");
  const [search, setSearch] = useState("");
  const { isDarkMode } = useDarkMode();

  const regions: SportRegion[] = [
    "All",
    "Europe",
    "Brazil",
    "Spain",
    "France",
    "Germany",
    "England",
  ];

  // Refs for carousel scrolling
  const casinosRef = useRef<HTMLDivElement>(null);
  const sportsbooksRef = useRef<HTMLDivElement>(null);
  const newCasinosRef = useRef<HTMLDivElement>(null);
  const specialFeaturesRef = useRef<HTMLDivElement>(null);
  const tournamentsRef = useRef<HTMLDivElement>(null);
  const casinoPromotionsRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (
    ref: React.RefObject<HTMLDivElement>,
    direction: "left" | "right"
  ) => {
    if (ref.current) {
      const scrollAmount = 300;
      const newScrollPosition =
        direction === "left"
          ? ref.current.scrollLeft - scrollAmount
          : ref.current.scrollLeft + scrollAmount;

      ref.current.scrollTo({
        left: newScrollPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <MainLayout title="Discovery">
      <div
        className={`min-h-screen ${isDarkMode ? "bg-slate-950" : "bg-gray-50"}`}
      >
        {/* Hero Section */}
        <div
          className={`relative overflow-hidden ${
            isDarkMode
              ? "bg-gradient-to-br from-slate-900 via-slate-950 to-black"
              : "bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-24">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 items-center">
              {/* Left Phone — visible on small screens too */}
              <div className="flex justify-center">
                <img
                  src="https://images.unsplash.com/photo-1617696991998-06ce6d87eaaf?crop=entropy&cs=srgb&fm=jpg&q=85"
                  alt="Phone Left"
                  className="w-40 sm:w-48 md:w-56 lg:w-64 transform -rotate-6 rounded-xl shadow-xl"
                  style={{ backgroundColor: "#f3f3f3" }}
                />
              </div>

              {/* Center Content */}
              <div className="text-center">
                <h1
                  className={`text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  All casinos.
                  <br />
                  One app
                </h1>
                <button className="px-8 py-4 bg-green-400 hover:bg-green-500 text-gray-900 font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all">
                  Create Wallet
                </button>
              </div>

              {/* Right Phone — visible on small screens too */}
              <div className="flex justify-center">
                <img
                  src="https://images.pexels.com/photos/8728283/pexels-photo-8728283.jpeg"
                  alt="Phone Right"
                  className="w-40 sm:w-48 md:w-56 lg:w-64 transform rotate-6 rounded-xl shadow-xl"
                  style={{ backgroundColor: "#8160F7" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
          <div
            className={`rounded-2xl shadow-lg p-4 ${
              isDarkMode ? "bg-slate-900 border border-slate-700" : "bg-white"
            }`}
          >
            <div className="flex items-center gap-3 relative">
              <Search
                size={24}
                className={isDarkMode ? "text-slate-400" : "text-gray-400"}
              />

              <input
                type="text"
                placeholder="Search Games, Casinos and Bonuses"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`flex-1 text-base placeholder-gray-400 outline-none pr-8 ${
                  isDarkMode ? "text-slate-100 bg-transparent" : "text-gray-600"
                }`}
              />

              {/* Clear (X) Button */}
              {search.length > 0 && (
                <button
                  onClick={() => setSearch("")}
                  className={`absolute right-0 flex items-center justify-center w-6 h-6 mr-1 rounded-full transition ${
                    isDarkMode
                      ? "bg-slate-700 hover:bg-slate-600"
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  <X
                    size={16}
                    className={isDarkMode ? "text-slate-100" : "text-gray-600"}
                  />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
          {/* Best Casinos */}
          <section>
            <SectionHeader
              title="Best casinos for YOU"
              onPrev={() => scrollCarousel(casinosRef, "left")}
              onNext={() => scrollCarousel(casinosRef, "right")}
              onSeeAll={() => console.log("Best casinos for YOU clicked")}
            />
            <div
              ref={casinosRef}
              className="flex gap-4 overflow-x-auto pb-4 no-scrollbar"
            >
              {discoveryMockData.casinos.map((casino, index) => (
                <CasinoCard key={index} {...casino} />
              ))}
            </div>
          </section>

          {/* Vault Earnings */}
          <section>
            <SectionHeader title="Vault Earnings" showNavigation={false} />
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-purple-600 to-indigo-600 p-12">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-white">
                  <p className="text-lg mb-2">Earn up to</p>
                  <p className="text-6xl font-bold mb-6">10% annually</p>
                  <button className="px-8 py-3 bg-white text-purple-600 font-bold rounded-2xl hover:bg-gray-100 transition-colors">
                    Start
                  </button>
                </div>
                <div className="flex-1 max-w-md">
                  <img
                    src="https://images.pexels.com/photos/13327957/pexels-photo-13327957.jpeg"
                    alt="Vault Safe - Marek Piwnicki on Pexels"
                    className="w-full h-auto"
                    style={{ backgroundColor: "#C51ECD" }}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Best Sportsbooks */}
          <section>
            <SectionHeader
              title="Best sportbooks for YOU"
              onPrev={() => scrollCarousel(sportsbooksRef, "left")}
              onNext={() => scrollCarousel(sportsbooksRef, "right")}
              onSeeAll={() => console.log("Best sportbooks for YOU clicked")}
            />
            <div
              ref={sportsbooksRef}
              className="flex gap-4 overflow-x-auto pb-4 no-scrollbar"
            >
              {discoveryMockData.sportsbooks.map((sportsbook, index) => (
                <CasinoCard key={index} {...sportsbook} />
              ))}
            </div>
          </section>

          {/* PlayID Offers */}
          <section>
            <SectionHeader title="PlayID Offers" showNavigation={false} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {discoveryMockData.playidOffers.map((offer, index) => (
                <PromotionCard key={index} {...offer} />
              ))}
            </div>
          </section>

          {/* Most Played in Germany */}
          <section>
            <SectionHeader
              title="Most Played in Germany"
              onSeeAll={() => console.log("Most Played clicked")}
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {discoveryMockData.mostPlayedGames
                .slice(0, 36)
                .map((game, index) => (
                  <GameCard key={index} {...game} />
                ))}
            </div>
          </section>

          {/* New Casinos */}
          <section>
            <SectionHeader
              title="New Casinos"
              onPrev={() => scrollCarousel(newCasinosRef, "left")}
              onNext={() => scrollCarousel(newCasinosRef, "right")}
              onSeeAll={() => console.log("New Casinos clicked")}
            />
            <div
              ref={newCasinosRef}
              className="flex gap-6 overflow-x-auto pb-4 no-scrollbar"
            >
              {discoveryMockData.newCasinos.map((casino, index) => (
                <TournamentCard key={index} {...casino} />
              ))}
            </div>
          </section>

          {/* Best Live Casino */}
          <section>
            <SectionHeader
              title="Best Live Casino in Germany"
              onSeeAll={() =>
                console.log("Best Live Casino in Germany clicked")
              }
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {discoveryMockData.liveCasino.slice(0, 36).map((game, index) => (
                <GameCard key={index} {...game} />
              ))}
            </div>
          </section>

          {/* Special Features */}
          <section>
            <SectionHeader
              title="Special Features"
              onPrev={() => scrollCarousel(specialFeaturesRef, "left")}
              onNext={() => scrollCarousel(specialFeaturesRef, "right")}
              onSeeAll={() => console.log("Special Features clicked")}
            />
            <div
              ref={specialFeaturesRef}
              className="flex gap-6 overflow-x-auto pb-4 no-scrollbar"
            >
              {discoveryMockData.specialFeatures.map((feature, index) => (
                <PromotionCard key={index} {...feature} />
              ))}
            </div>
          </section>

          {/* Sport Highlights */}
          <section>
            <SectionHeader
              title="Sport Highlights"
              onSeeAll={() => console.log("Sport Highlights clicked")}
            />

            <div className="flex gap-3 mb-6 overflow-x-auto pb-2 no-scrollbar">
              {regions.map((region) => (
                <button
                  key={region}
                  onClick={() => setSelectedRegion(region)}
                  className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-colors ${
                    selectedRegion === region
                      ? "bg-indigo-100 text-indigo-700"
                      : isDarkMode
                      ? "bg-slate-800 text-slate-200 hover:bg-slate-700"
                      : "bg-white text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {discoveryMockData.sportHighlights.map((event, index) => (
                <SportEventCard key={index} {...event} />
              ))}
            </div>
          </section>

          {/* Tournaments */}
          <section>
            <SectionHeader
              title="Tournaments"
              onPrev={() => scrollCarousel(tournamentsRef, "left")}
              onNext={() => scrollCarousel(tournamentsRef, "right")}
              onSeeAll={() => console.log("Tournaments clicked")}
            />
            <div
              ref={tournamentsRef}
              className="flex gap-6 overflow-x-auto pb-4 no-scrollbar"
            >
              {discoveryMockData.tournaments.map((tournament, index) => (
                <TournamentCard key={index} {...tournament} />
              ))}
            </div>
          </section>

          {/* New Games */}
          <section>
            <SectionHeader
              title="New Games"
              onSeeAll={() => console.log("New Games clicked")}
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {discoveryMockData.newGames.slice(0, 36).map((game, index) => (
                <GameCard key={index} {...game} />
              ))}
            </div>
          </section>

          {/* Real Claw Machine */}
          <section>
            <SectionHeader title="Real Claw Machine" showNavigation={false} />
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 p-12">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-white">
                  <p className="text-lg mb-2">Grab your prize up to</p>
                  <p className="text-6xl font-bold mb-6">€2,000</p>
                  <button className="px-8 py-3 bg-white text-indigo-600 font-bold rounded-2xl hover:bg-gray-100 transition-colors">
                    Play now
                  </button>
                </div>
                <div className="flex-1 max-w-md">
                  <img
                    src="https://images.unsplash.com/photo-1533654238074-8841f6e8e610?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxjbGF3JTIwbWFjaGluZSUyMGFyY2FkZSUyMHRveXMlMjBwcml6ZXN8ZW58MHwwfHxibHVlfDE3NjM3MDM3NTJ8MA&ixlib=rb-4.1.0&q=85"
                    alt="Claw Machine - Ciaran O'Brien on Unsplash"
                    className="w-full h-auto"
                    style={{ backgroundColor: "#0c59d9" }}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Casino Promotions */}
          <section>
            <SectionHeader
              title="Casino Promotions"
              onPrev={() => scrollCarousel(casinoPromotionsRef, "left")}
              onNext={() => scrollCarousel(casinoPromotionsRef, "right")}
              onSeeAll={() => console.log("Casino Promotions clicked")}
            />
            <div
              ref={casinoPromotionsRef}
              className="flex gap-6 overflow-x-auto pb-4 no-scrollbar"
            >
              {discoveryMockData.casinoPromotions.map((promo, index) => (
                <PromotionCard key={index} {...promo} />
              ))}
            </div>
          </section>

          {/* Top Sports Events */}
          <section>
            <SectionHeader
              title="Top Sports Events"
              onSeeAll={() => console.log("Top Sports Events clicked")}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {discoveryMockData.topSportsEvents.map((event, index) => (
                <SportEventCard key={index} {...event} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </MainLayout>
  );
};

export default Discovery;
