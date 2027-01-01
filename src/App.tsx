import Header from "#/components/layout/Header.tsx";
import Footer from "#/components/layout/Footer.tsx";

function App() {
  return (
    <>
      <Header />
      <h1 className="flex items-center justify-center min-h-dvh text-black">
        This site is building
      </h1>
      <Footer />
    </>
  );
}

export default App;
