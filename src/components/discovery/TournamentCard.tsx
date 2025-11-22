import { useDarkMode } from "../../hooks/useDarKMode";
import type { TournamentCardProps } from "../../types/discovery.types";

const TournamentCard = ({
  image,
  icon,
  name,
  price,
  badge,
}: TournamentCardProps) => {
  const { isDarkMode } = useDarkMode();

  return (
    <div
      className={`
        relative rounded-2xl overflow-hidden
        shadow-md hover:shadow-lg transition-shadow cursor-pointer flex-shrink-0
        w-64 sm:w-72 md:w-80
        border
        ${
          isDarkMode
            ? "bg-neutral-900 border-neutral-700"
            : "bg-white border-gray-100"
        }
      `}
    >
      {badge && (
        <div className="absolute top-3 left-3 z-10">
          <span
            className={`
              px-3 py-1 text-xs font-bold rounded-full uppercase
              ${
                isDarkMode
                  ? "bg-purple-700 text-purple-50"
                  : "bg-purple-100 text-purple-700"
              }
            `}
          >
            {badge}
          </span>
        </div>
      )}

      {/* Image */}
      <div className="h-32 sm:h-36 md:h-40 overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex items-center gap-3 sm:gap-4">
        <img
          src={icon}
          alt={name}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-contain flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <p
            className={`
              text-sm sm:text-base font-semibold truncate
              ${isDarkMode ? "text-neutral-100" : "text-gray-900"}
            `}
          >
            {name}
          </p>
          <p
            className={`
              text-xs sm:text-sm mt-1
              ${isDarkMode ? "text-emerald-300" : "text-emerald-600"}
            `}
          >
            Price: {price}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TournamentCard;
