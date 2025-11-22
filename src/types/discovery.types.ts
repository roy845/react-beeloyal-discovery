// Discovery page type definitions

export type CasinoCategory = "casino" | "sportsbook" | "both";
export type PromotionType = "SPORT" | "CASINO" | "FEATURES";
export type SportRegion =
  | "All"
  | "Europe"
  | "Brazil"
  | "Spain"
  | "France"
  | "Germany"
  | "England";

export interface CasinoCardProps {
  logo: string;
  name: string;
  bonus: string;
  link: string;
}

export interface GameCardProps {
  thumbnail: string;
  title: string;
  isNew?: boolean;
}

export interface PromotionCardProps {
  image: string;
  icon: string;
  title: string;
  description: string;
  badge?: string;
}

export interface SportEventProps {
  date: string;
  team1: {
    name: string;
    icon: string;
  };
  team2: {
    name: string;
    icon: string;
  };
  odds: number[];
}

export interface TournamentCardProps {
  image: string;
  icon: string;
  name: string;
  price: string;
  badge?: string;
}

export interface DiscoveryPageData {
  casinos: CasinoCardProps[];
  sportsbooks: CasinoCardProps[];
  playidOffers: PromotionCardProps[];
  mostPlayedGames: GameCardProps[];
  newCasinos: TournamentCardProps[];
  liveCasino: GameCardProps[];
  specialFeatures: PromotionCardProps[];
  sportHighlights: SportEventProps[];
  tournaments: TournamentCardProps[];
  newGames: GameCardProps[];
  casinoPromotions: PromotionCardProps[];
  topSportsEvents: SportEventProps[];
}
