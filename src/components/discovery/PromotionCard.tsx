import { useDarkMode } from "../../hooks/useDarKMode";
import type { PromotionCardProps } from "../../types/discovery.types";

const PromotionCard = ({ image, icon, title, badge }: PromotionCardProps) => {
  const { isDarkMode } = useDarkMode();

  return (
    <div
      className={`
        relative rounded-2xl sm:rounded-3xl overflow-hidden
        shadow-lg hover:shadow-xl transition-shadow cursor-pointer flex-shrink-0
        w-64 sm:w-72 md:w-80 lg:w-96 max-w-full
        bg-gradient-to-br
       
      `}
    >
      {badge && (
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
          <span
            className={`
              px-2.5 py-1 sm:px-3.5 sm:py-1.5
              text-[10px] sm:text-xs font-bold rounded-full uppercase
              ${
                isDarkMode
                  ? "bg-slate-100 text-slate-900"
                  : "bg-black text-white"
              }
            `}
          >
            {badge}
          </span>
        </div>
      )}

      <div className="h-36 sm:h-44 md:h-52 lg:h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          style={{ backgroundColor: "#E0E7FF" }}
        />
      </div>

      <div
        className={`
          p-4 sm:p-5 md:p-6 flex items-center gap-3 sm:gap-4
          ${isDarkMode ? "bg-slate-900" : "bg-white"}
        `}
      >
        <img
          src={icon}
          alt=""
          className="w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-lg flex-shrink-0"
        />

        <p
          className={`
            text-sm sm:text-base md:text-lg font-bold leading-snug line-clamp-2
            ${isDarkMode ? "text-slate-50" : "text-gray-900"}
          `}
        >
          {title}
        </p>
      </div>
    </div>
  );
};

export default PromotionCard;
