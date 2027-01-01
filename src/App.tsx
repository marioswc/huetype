import Header from "#/components/layout/Header.tsx";
import Footer from "#/components/layout/Footer.tsx";
import NotFoundPage from "./pages/NotFound.tsx";
import PanelPage from "./pages/Panel.tsx";

const isHome = window.location.pathname === "/";

function App() {
  return (
    <div className="min-h-dvh flex flex-col">
      <Header />
      {isHome ? <PanelPage /> : <NotFoundPage />}
      <Footer />
    </div>
  );
}

export default App;
