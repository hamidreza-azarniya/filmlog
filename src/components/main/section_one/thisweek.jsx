import { useEffect, useState } from "react";
import { useLanguage } from "../../../i18n/LanguageContext";

const Cards = () => {
  const { language } = useLanguage();
  const lang = language == "fa" ? "fa-IR" : "en-US";
  const TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN;
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    const url = `https://api.themoviedb.org/3/movie/popular?language=${lang}&page=1`;
    async function getMovie() {
      try {
        const response = await fetch(url, {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${TOKEN}`,
          },
        });

        if (!response.ok) {
          throw new Error("API Request Failed");
        }
        const data = await response.json();
        console.log(data.results);
        setMovies(() => data.results);
      } catch (error) {
        console.log(error);
      }
    }
    getMovie();
  }, [lang]);
  console.log("movie", movies);
  return (
    <div className=" grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {movies.slice(0, 8).map((movie) => (
        <div key={movie.id} className="">
          <div className="rounded-2xl overflow-hidden mb-4">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`}
              alt={movie.title}
              className="w-full"
            />
          </div>
          <div className="flex justify-between items-end px-3">
            <div>
              <h3 className="text-[0.9rem] text-(--text) font-bold">
                {movie.title}
              </h3>
              <p>{movie.release_date.slice(0, 4)}</p>
            </div>
            <h4>{movie.vote_average.toFixed(1)}</h4>
          </div>
        </div>
      ))}
    </div>
  );
};

const Thisweek = () => {
  const { t } = useLanguage();
  return (
    <section className="max-w-360 mx-auto w-full flex flex-col mt-20 px-4">
      <div className="flex justify-between items-end">
        <div>
          <h4 className="text-(--blue-hover)">{t("thisweek.ariaLabel")}</h4>
          <h2 className="text-(--text) text-3xl font-extrabold py-6">
            {t("thisweek.title")}
          </h2>
        </div>
        <div>
          <button className="rounded-2xl text-center px-4 py-3 ">
            {t("thisweek.btnAll")} <i className="bi bi-arrow-right pl-3"></i>
          </button>
        </div>
      </div>
      <Cards />
    </section>
  );
};
export default Thisweek;
