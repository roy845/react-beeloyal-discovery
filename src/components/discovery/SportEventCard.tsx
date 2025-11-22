import { useDarkMode } from "../../hooks/useDarKMode";
import type { SportEventProps } from "../../types/discovery.types";

const SportEventCard = ({ date, team1, team2, odds }: SportEventProps) => {
  const { isDarkMode } = useDarkMode();

  return (
    <div
      className={`
        rounded-2xl p-6 transition-shadow shadow-sm hover:shadow-md
        ${isDarkMode ? "bg-neutral-800" : "bg-white"}
      `}
    >
      {/* Date */}
      <p
        className={`
          text-sm mb-4 
          ${isDarkMode ? "text-neutral-400" : "text-gray-500"}
        `}
      >
        {date}
      </p>

      {/* Teams */}
      <div className="space-y-3 mb-4">
        {/* Team 1 */}
        <div className="flex items-center gap-3">
          <span className="text-2xl">{team1.icon}</span>
          <span
            className={`
              text-base font-semibold
              ${isDarkMode ? "text-white" : "text-gray-900"}
            `}
          >
            {team1.name}
          </span>
        </div>

        {/* Team 2 */}
        <div className="flex items-center gap-3">
          <span className="text-2xl">{team2.icon}</span>
          <span
            className={`
              text-base font-semibold
              ${isDarkMode ? "text-white" : "text-gray-900"}
            `}
          >
            {team2.name}
          </span>
        </div>
      </div>

      {/* Odds */}
      <div className="flex gap-2 flex-wrap">
        {odds.map((odd, index) => (
          <button
            key={index}
            className={`
              px-6 py-2 rounded-full font-semibold text-sm transition-colors
              ${
                isDarkMode
                  ? "bg-indigo-900 text-indigo-300 hover:bg-indigo-800"
                  : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
              }
            `}
          >
            {odd}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SportEventCard;
