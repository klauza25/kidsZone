import Header from './Header';

import Hero from './Hero';



const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Gallery />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;