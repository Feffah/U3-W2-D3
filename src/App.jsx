import React, { useState, useEffect } from "react";
import NetflixNav from "./components/Netflixnav";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import { Route, BrowserRouter, Routes } from "react-router";
import TvShow from "./Pages/TvShow";
import Home from "./Pages/Home";

const apiKey = '73aa4e34';

export default function App() {
  const [trending, setTrending] = useState([]);
  const [harryPotter, setHarryPotter] = useState([]);
  const [lotr, setLotr] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        const fetchMovies = async (searchTerm) => {
          const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(searchTerm)}`);
          const data = await res.json();
          if (data.Response === "True") return data.Search;
          return [];
        };

        const [hp, lotrMovies, trendingMovies] = await Promise.all([
          fetchMovies("Harry Potter"),
          fetchMovies("Lord of the Rings"),
          fetchMovies("Star Wars"),
        ]);

        setHarryPotter(hp);
        setLotr(lotrMovies);
        setTrending(trendingMovies);

      } catch (err) {
        setError("Errore nel caricamento dei film");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <div className="text-white text-center mt-5">Caricamento...</div>;
  if (error) return <div className="text-white text-center mt-5">{error}</div>;

  return (

    
    
        <>
        <BrowserRouter>
        <div className="bg-black text-light">
      <NetflixNav />

      <div>
          <div id="app">

              <Routes>
                {/* All'interno di questo tag andiamo a definire rotte e relativi componenti.  */}
                <Route path="/" element={<Home/>}/>
                <Route path='/tvShow' element={<TvShow/>}/>
                <Route path='/MovieDetails/:id' element={<MovieDetails/>}/>
                {/* <Route path='*' element={<NotFound/>}/> */}

              </Routes>

          </div>
      </div>

      <Footer />
    </div>

        </BrowserRouter>
    </>
  );
}