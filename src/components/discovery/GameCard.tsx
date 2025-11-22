import { useDarkMode } from "../../hooks/useDarKMode";
import type { GameCardProps } from "../../types/discovery.types";

const GameCard = ({ thumbnail, title }: GameCardProps) => {
  const { isDarkMode } = useDarkMode();

  return (
    <div
      className={`
        relative rounded-2xl overflow-hidden
        shadow-sm hover:shadow-md transition-shadow cursor-pointer group
        w-full aspect-square
        ${isDarkMode ? "bg-slate-900" : "bg-gray-100"}
      `}
    >
      <img
        src={thumbnail}
        alt={title}
        className="
          absolute inset-0
          w-full h-full
          object-cover
          transform transition-transform duration-300 ease-out
          group-hover:scale-105
        "
      />

      <div
        className={`
          absolute inset-0
          bg-gradient-to-t from-black/60 to-transparent
          opacity-0 group-hover:opacity-100
          transition-opacity duration-300
        `}
      />
    </div>
  );
};

export default GameCard;
