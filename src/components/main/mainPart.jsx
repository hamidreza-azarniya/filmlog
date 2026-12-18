import { useState, useEffect } from "react";
import { useLanguage } from "../../i18n/LanguageContext.jsx";
import Thisweek from "./section_one/thisweek.jsx";
const ShowTime = () => {
  const { language } = useLanguage();
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      setTime(now.toLocaleTimeString(language === "fa" ? "fa-IR" : "en-US"));
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);
  return (
    <span className="flex gap-2">
      <i className="bi bi-clock"></i>
      <span>{time}</span>
    </span>
  );
};

const Main = () => {
  const { t } = useLanguage();

  return (
    <main className="w-full overflow-x-clip">
      <section className="relative isolate flex min-h-[90vh] items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="/img/hero-D2jHx1u8.jpg"
            alt={t("hero.imageAlt")}
            className="h-full w-full object-cover"
          />

          <div
            className="absolute
           inset-0 bg-linear-to-r from-(--black)/100 via-transparent to-transparent"
          />
          <div className="absolute inset-0 bg-linear-to-t from-(--img-bgcolor) via-transparent to-transparent" />
        </div>

        <div className="mx-auto flex w-full max-w-360 flex-col gap-6 px-6 mt-60">
          <h4 className="text-(--text) font-bold text-white">
            {t("hero.eyebrow")}
          </h4>

          <h1 className="hero-title text-6xl font-normal text-white">
            {t("hero.title")}
          </h1>

          <p className="hero-description max-w-lg text-gray-300">
            {t("hero.description")}
          </p>

          <div className="">
            <div className="flex items-center gap-4 text-white flex-wrap">
              <span className="flex gap-2 font-bold">
                <i className="bi bi-star text-amber-300"></i>
                <span>8.6</span>
              </span>
              <span>2025</span>
              <ShowTime />
              <div className="flex gap-3 items-center">
                <span className="py-1 px-3 border border-solid rounded-2xl border-[#00000070] text-white bg-[#00000046] pb-2">
                  {t("hero.janer")[0]}
                </span>
                <span className="py-1 px-3 border border-solid rounded-2xl border-[#00000070] text-white bg-[#00000046] pb-2">
                  {t("hero.janer")[1]}
                </span>
              </div>
            </div>
            <button className="group px-4 py-2 bg-white text-black transition-all duration-500 hover:bg-(--blue-hover) rounded-2xl my-16 flex items-center text-center">
              <span>{t("hero.btn")}</span>
              <i className={`bi bi-arrow-${t("hero.btnIcon")} px-2 pt-1`}></i>
            </button>
          </div>
        </div>
      </section>
      <Thisweek />
    </main>
  );
};

export default Main;
