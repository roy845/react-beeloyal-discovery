import type { DiscoveryPageData } from "../types/discovery.types";

export const discoveryMockData: DiscoveryPageData = {
  casinos: [
    {
      logo: "https://i.pravatar.cc/100?u=librabet",
      name: "Librabet",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
    {
      logo: "https://i.pravatar.cc/100?u=spinanga",
      name: "Spinanga",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
    {
      logo: "https://i.pravatar.cc/100?u=sgcasino",
      name: "SGCasino",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
    {
      logo: "https://i.pravatar.cc/100?u=pistolo",
      name: "Pistolo",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
    {
      logo: "https://i.pravatar.cc/100?u=legiano",
      name: "Legiano",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
    {
      logo: "https://i.pravatar.cc/100?u=casinia",
      name: "Casinia",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
    {
      logo: "https://i.pravatar.cc/100?u=posido",
      name: "Posido",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
    {
      logo: "https://i.pravatar.cc/100?u=nomini",
      name: "Nomini",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
  ],
  sportsbooks: [
    {
      logo: "https://i.pravatar.cc/100?u=frumzi",
      name: "Frumzi",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
    {
      logo: "https://i.pravatar.cc/100?u=wazamba",
      name: "Wazamba",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
    {
      logo: "https://i.pravatar.cc/100?u=librabet2",
      name: "Librabet",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
    {
      logo: "https://i.pravatar.cc/100?u=amunra",
      name: "Amunra",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
    {
      logo: "https://i.pravatar.cc/100?u=bankonbet",
      name: "Bankonbet",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
    {
      logo: "https://i.pravatar.cc/100?u=sgcasino2",
      name: "SGCasino",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
    {
      logo: "https://i.pravatar.cc/100?u=rabona",
      name: "Rabona",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
    {
      logo: "https://i.pravatar.cc/100?u=nomini2",
      name: "Nomini",
      bonus: "150% Bonus Up To...",
      link: "#",
    },
  ],
  playidOffers: [
    {
      image:
        "https://images.unsplash.com/photo-1701635619693-df0e5f1fa074?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxnaWZ0JTIwYm94JTIwcHJlc2VudCUyMDNEJTIwcmVuZGVyJTIwcmliYm9ufGVufDB8Mnx8Ymx1ZXwxNzYzNzAzNzQ4fDA&ixlib=rb-4.1.0&q=85",
      icon: "https://i.pravatar.cc/50?u=playid",
      title: "Pass KYC - Get €5 Bonus",
      description: "",
    },
    {
      image:
        "https://images.pexels.com/photos/9099824/pexels-photo-9099824.jpeg",
      icon: "https://i.pravatar.cc/50?u=playid",
      title: "€10 First Deposit Bonus",
      description: "",
    },
    {
      image:
        "https://images.pexels.com/photos/25630351/pexels-photo-25630351.jpeg",
      icon: "https://i.pravatar.cc/50?u=playid",
      title: "Get 50% Weekly Reload Bonus up to €25",
      description: "",
    },
  ],
  mostPlayedGames: Array.from({ length: 36 }, (_, i) => ({
    thumbnail: `https://i.pravatar.cc/150?u=game${i}`,
    title: `Game ${i + 1}`,
  })),
  newCasinos: [
    {
      image:
        "https://images.pexels.com/photos/8728283/pexels-photo-8728283.jpeg",
      icon: "https://i.pravatar.cc/60?u=onlyspins",
      name: "OnlySpins",
      price: "150% BONUS UP TO €100 + 100 FS!",
      badge: "NEW",
    },
    {
      image:
        "https://images.pexels.com/photos/8728282/pexels-photo-8728282.jpeg",
      icon: "https://i.pravatar.cc/60?u=dragonia",
      name: "Dragonia",
      price: "150% BONUS UP TO €100 + 100 FS!",
      badge: "NEW",
    },
    {
      image:
        "https://images.pexels.com/photos/5899273/pexels-photo-5899273.jpeg",
      icon: "https://i.pravatar.cc/60?u=spinbara",
      name: "Spinbara",
      price: "150% BONUS UP TO €100 + 100 FS!",
      badge: "NEW",
    },
    {
      image:
        "https://images.pexels.com/photos/8728283/pexels-photo-8728283.jpeg",
      icon: "https://i.pravatar.cc/60?u=bigclash",
      name: "BigClash",
      price: "150% BONUS UP TO €100 + 100 FS!",
      badge: "NEW",
    },
  ],
  liveCasino: Array.from({ length: 36 }, (_, i) => ({
    thumbnail: `https://i.pravatar.cc/150?u=livecasino${i}`,
    title: `Blackjack ${i + 1}`,
  })),
  specialFeatures: [
    {
      image:
        "https://images.pexels.com/photos/8728283/pexels-photo-8728283.jpeg",
      icon: "https://i.pravatar.cc/60?u=bigclash2",
      title: "Go Fight €11,000",
      description: "",
      badge: "FEATURES",
    },
    {
      image:
        "https://images.pexels.com/photos/8728282/pexels-photo-8728282.jpeg",
      icon: "https://i.pravatar.cc/60?u=amunra2",
      title: "Bonus Crab €300",
      description: "",
      badge: "FEATURES",
    },
    {
      image:
        "https://images.pexels.com/photos/5899273/pexels-photo-5899273.jpeg",
      icon: "https://i.pravatar.cc/60?u=rtbet",
      title: "Cities €2,000",
      description: "",
      badge: "FEATURES",
    },
    {
      image:
        "https://images.pexels.com/photos/8728283/pexels-photo-8728283.jpeg",
      icon: "https://i.pravatar.cc/60?u=legiano2",
      title: "Clash Battle €14,000",
      description: "",
      badge: "FEATURES",
    },
  ],
  sportHighlights: [
    {
      date: "Nov 20, 2025",
      team1: { name: "Anadolu Efes", icon: "🔵" },
      team2: { name: "Barcelona", icon: "⚫" },
      odds: [2.67, 1.55, 3.5],
    },
    {
      date: "Nov 20, 2025",
      team1: { name: "Olimpia Milano", icon: "🔴" },
      team2: { name: "Hapoel Tel-Aviv", icon: "⚫" },
      odds: [2.42, 1.65, 3.5],
    },
    {
      date: "Nov 21, 2025",
      team1: { name: "Valencia CF", icon: "🔴" },
      team2: { name: "Levante", icon: "🔵" },
      odds: [2.05, 3.6, 3.5],
    },
    {
      date: "Nov 20, 2025",
      team1: { name: "EC Juventude", icon: "🟢" },
      team2: { name: "Cruzeiro", icon: "🔵" },
      odds: [3.8, 3.5, 2],
    },
    {
      date: "Nov 20, 2025",
      team1: { name: "Real Madrid", icon: "🔵" },
      team2: { name: "Zalgiris", icon: "🟢" },
      odds: [1.3226, 3.5, 2.5],
    },
    {
      date: "Nov 21, 2025",
      team1: { name: "OGC Nice", icon: "🔴" },
      team2: { name: "Marseille", icon: "⚪" },
      odds: [3.8, 3.75, 1.9231],
    },
  ],
  tournaments: [
    {
      image:
        "https://images.unsplash.com/photo-1533654238074-8841f6e8e610?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxjbGF3JTIwbWFjaGluZSUyMGFyY2FkZSUyMHRveXMlMjBwcml6ZXN8ZW58MHwwfHxibHVlfDE3NjM3MDM3NTJ8MA&ixlib=rb-4.1.0&q=85",
      icon: "https://i.pravatar.cc/60?u=sgcasino3",
      name: "CashCrab Monthly Race",
      price: "€560",
      badge: "SPORT",
    },
    {
      image:
        "https://images.unsplash.com/photo-1700085663927-d223c604fb57?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxjbGF3JTIwbWFjaGluZSUyMGFyY2FkZSUyMHRveXMlMjBwcml6ZXN8ZW58MHwwfHxibHVlfDE3NjM3MDM3NTJ8MA&ixlib=rb-4.1.0&q=85",
      icon: "https://i.pravatar.cc/60?u=playid2",
      name: "Drop And Wins",
      price: "€2,000,000",
      badge: "SPORT",
    },
    {
      image:
        "https://images.pexels.com/photos/5781270/pexels-photo-5781270.jpeg",
      icon: "https://i.pravatar.cc/60?u=rtbet2",
      name: "The Masters",
      price: "€1,500",
      badge: "SPORT",
    },
    {
      image:
        "https://images.unsplash.com/photo-1533654238074-8841f6e8e610?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxjbGF3JTIwbWFjaGluZSUyMGFyY2FkZSUyMHRveXMlMjBwcml6ZXN8ZW58MHwwfHxibHVlfDE3NjM3MDM3NTJ8MA&ixlib=rb-4.1.0&q=85",
      icon: "https://i.pravatar.cc/60?u=posido2",
      name: "Monthly Race",
      price: "2,500",
      badge: "SPORT",
    },
  ],
  newGames: Array.from({ length: 36 }, (_, i) => ({
    thumbnail: `https://i.pravatar.cc/150?u=newgame${i}`,
    title: `New Game ${i + 1}`,
  })),
  casinoPromotions: [
    {
      image:
        "https://images.pexels.com/photos/8728283/pexels-photo-8728283.jpeg",
      icon: "https://i.pravatar.cc/60?u=playid3",
      title: "Weekly Reload Bonus",
      description: "",
      badge: "SPORT",
    },
    {
      image:
        "https://images.pexels.com/photos/8728282/pexels-photo-8728282.jpeg",
      icon: "https://i.pravatar.cc/60?u=sgcasino4",
      title: "Live Trivia Game",
      description: "",
      badge: "CASINO",
    },
    {
      image:
        "https://images.pexels.com/photos/5899273/pexels-photo-5899273.jpeg",
      icon: "https://i.pravatar.cc/60?u=legiano3",
      title: "Accumulator Boost",
      description: "",
      badge: "SPORT",
    },
    {
      image:
        "https://images.pexels.com/photos/8728283/pexels-photo-8728283.jpeg",
      icon: "https://i.pravatar.cc/60?u=posido3",
      title: "Bet Builder",
      description: "",
      badge: "SPORT",
    },
  ],
  topSportsEvents: [
    {
      date: "Nov 20, 2025",
      team1: { name: "Anadolu Efes", icon: "🔵" },
      team2: { name: "Barcelona", icon: "⚫" },
      odds: [2.67, 1.55, 3.5],
    },
    {
      date: "Nov 20, 2025",
      team1: { name: "Olimpia Milano", icon: "🔴" },
      team2: { name: "Hapoel Tel-Aviv", icon: "⚫" },
      odds: [2.42, 1.65, 2.5],
    },
    {
      date: "Nov 21, 2025",
      team1: { name: "Valencia CF", icon: "🔴" },
      team2: { name: "Levante", icon: "🔵" },
      odds: [2.05, 3.6, 3.5],
    },
    {
      date: "Nov 20, 2025",
      team1: { name: "EC Juventude", icon: "🟢" },
      team2: { name: "Cruzeiro", icon: "🔵" },
      odds: [3.8, 3.5, 2],
    },
  ],
};
