import { useDarkMode } from "../../hooks/useDarKMode";
import type { CasinoCardProps } from "../../types/discovery.types";
import { ExternalLink } from "lucide-react";

const CasinoCard = ({ logo, name, bonus, link }: CasinoCardProps) => {
  const { isDarkMode } = useDarkMode();

  return (
    <div
      className={`
        rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow
        flex-shrink-0 w-48 sm:w-56 md:w-64 border
        ${
          isDarkMode
            ? "bg-slate-900 border-slate-700"
            : "bg-white border-gray-100"
        }
      `}
    >
      <div className="flex flex-col items-center gap-3 sm:gap-4">
        {/* Logo */}
        <div className="w-full h-14 sm:h-16 md:h-20 flex items-center justify-center">
          <img
            src={logo}
            alt={`${name} logo`}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* Name + Bonus */}
        <div className="text-center w-full">
          <h3
            className={`
              text-sm sm:text-base md:text-lg font-semibold mb-1 truncate
              ${isDarkMode ? "text-slate-50" : "text-gray-800"}
            `}
          >
            {name}
          </h3>
          <p
            className={`text-xs sm:text-sm font-medium ${
              isDarkMode ? "text-indigo-300" : "text-indigo-600"
            }`}
          >
            {bonus}
          </p>
        </div>

        {/* Visit Button */}
        <a
          href={link}
          className={`
            flex items-center justify-center
            w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10
            rounded-full transition-colors
            ${
              isDarkMode
                ? "bg-slate-800 hover:bg-slate-700"
                : "bg-indigo-50 hover:bg-indigo-100"
            }
          `}
          aria-label={`Visit ${name}`}
        >
          <ExternalLink
            size={16}
            className={isDarkMode ? "text-indigo-300" : "text-indigo-600"}
          />
        </a>
      </div>
    </div>
  );
};

export default CasinoCard;
