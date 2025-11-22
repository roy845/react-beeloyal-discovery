import { Helmet } from "react-helmet";
import { useDarkMode } from "../../hooks/useDarKMode";
import { useState } from "react";
import Sidebar from "../Sidebar";
import MainHeader from "../common/MainHeader";

type LayoutProps = {
  children?: React.ReactNode;
  title?: string;
  description?: string;
  keywords?: string;
  author?: string;
};

export default function MainLayout({
  children,
  title,
  description,
  keywords,
  author,
}: LayoutProps): JSX.Element {
  const { isDarkMode } = useDarkMode();
  const [isSidebarOpen, setSidebarOpen] = useState<boolean>(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        {description && <meta name="description" content={description} />}
        {keywords && <meta name="keywords" content={keywords} />}
        {author && <meta name="author" content={author} />}
        <title>{title ?? "App"}</title>
      </Helmet>

      <div
        className={`min-h-screen w-full flex overflow-x-hidden transition-colors duration-300 ${
          isDarkMode ? "bg-gray-900 text-gray-200" : "bg-gray-50 text-gray-900"
        }`}
      >
        {/* Sidebar (handles its own responsive behavior) */}
        <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

        {/* Main Content Wrapper */}
        <div className="flex flex-col flex-1 min-h-screen min-w-0">
          {/* Header (mobile + desktop) */}
          <MainHeader
            title="React Auth App"
            toggleSidebar={toggleSidebar}
            isSidebarOpen={isSidebarOpen}
          />

          {/* Page Content */}
          <main>{children}</main>
        </div>
      </div>
    </>
  );
}
// max-w-7xl
