import Header from "#/components/layout/Header.tsx";
import Footer from "#/components/layout/Footer.tsx";
import NotFoundPage from "./pages/NotFound";

const isHome = window.location.pathname === "/";

function App() {
  return (
    <div className="min-h-dvh flex flex-col">
      <Header />
      {isHome ? (
        <h1 className="flex flex-1 justify-center items-center text-2xl font-extrabold">
          This site is building
        </h1>
      ) : (
        <NotFoundPage />
      )}
      <Footer />
    </div>
  );
}

export default App;
