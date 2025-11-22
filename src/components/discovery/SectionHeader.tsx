import { ChevronLeft, ChevronRight } from "lucide-react";
import { useDarkMode } from "../../hooks/useDarKMode";

interface SectionHeaderProps {
  title: string;
  onPrev?: () => void;
  onNext?: () => void;
  onSeeAll?: () => void;
  showNavigation?: boolean;
  showSeeAll?: boolean;
}

const SectionHeader = ({
  title,
  onPrev,
  onNext,
  onSeeAll,
  showNavigation = true,
  showSeeAll = true,
}: SectionHeaderProps) => {
  const { isDarkMode } = useDarkMode();

  return (
    <div className="flex items-center justify-between mb-4 sm:mb-6">
      {/* Title */}
      <h2
        className={`
          text-lg sm:text-xl md:text-2xl lg:text-3xl
          font-bold truncate max-w-[60%] sm:max-w-full
          ${isDarkMode ? "text-gray-100" : "text-gray-900"}
        `}
      >
        {title}
      </h2>

      {/* Navigation */}
      {showNavigation && (
        <div className="flex items-center gap-2 sm:gap-3">
          {/* See All Button */}
          {showSeeAll && (
            <button
              onClick={onSeeAll}
              className={`
                 sm:block
                px-4 sm:px-6 py-1.5 sm:py-2
                text-sm sm:text-base font-semibold rounded-full border transition-colors
                ${
                  isDarkMode
                    ? "text-indigo-300 border-indigo-500 hover:bg-indigo-900"
                    : "text-indigo-600 border-indigo-200 hover:bg-indigo-50"
                }
              `}
            >
              See All
            </button>
          )}

          {/* Prev */}
          <button
            onClick={onPrev}
            className={`
              w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center
              rounded-full border transition-colors
              ${
                isDarkMode
                  ? "border-gray-600 hover:bg-gray-800"
                  : "border-gray-300 hover:bg-gray-50"
              }
            `}
            aria-label="Previous"
          >
            <ChevronLeft
              size={18}
              className={
                isDarkMode
                  ? "text-gray-200 sm:w-5 sm:h-5"
                  : "text-gray-700 sm:w-5 sm:h-5"
              }
            />
          </button>

          {/* Next */}
          <button
            onClick={onNext}
            className={`
              w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center
              rounded-full border transition-colors
              ${
                isDarkMode
                  ? "border-gray-600 hover:bg-gray-800"
                  : "border-gray-300 hover:bg-gray-50"
              }
            `}
            aria-label="Next"
          >
            <ChevronRight
              size={18}
              className={
                isDarkMode
                  ? "text-gray-200 sm:w-5 sm:h-5"
                  : "text-gray-700 sm:w-5 sm:h-5"
              }
            />
          </button>
        </div>
      )}
    </div>
  );
};

export default SectionHeader;
