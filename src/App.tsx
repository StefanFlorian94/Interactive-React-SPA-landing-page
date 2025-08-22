import Footer from "./components/Footer";
import Header from "./components/Header";
import Homepage from "./components/homepage/Homepage";

function App() {
  return (
    <>
      <div>
        <Header />
        <main className="mx-2 sm:mx-4 md:mx-12">
          <Homepage />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
