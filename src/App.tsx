import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { GuidePage } from "./pages/GuidePage";
import { LibraryPage } from "./pages/LibraryPage";

function ScrollManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<LibraryPage />} />
          <Route path="game/:gameId" element={<GuidePage />} />
          <Route path="game/:gameId/:sectionId" element={<GuidePage />} />
          <Route path="*" element={<LibraryPage />} />
        </Route>
      </Routes>
    </>
  );
}
