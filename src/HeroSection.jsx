import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const images = [
    "https://nic-pruefstelle.de/wp-content/uploads/2025/08/tuv-hauptuntersuchung-bad-kreuznach.webp",
    "https://nic-pruefstelle.de/wp-content/uploads/2025/08/tuv-pruefstelle-bad-kreuznach-00006.webp",
    "https://nic-pruefstelle.de/wp-content/uploads/2025/08/tuv-pruefstelle-bad-kreuznach-00003.webp",
  ];

  return (
    <section className="w-full bg-slate-100">
      {/* MAIN CONTAINER */}
      <div className="flex flex-col lg:flex-row items-stretch min-h-screen -mt-10">
        {/* LEFT CONTENT */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 md:px-12 py-10">
          <h2 className="text-2xl md:text-4xl font-bold text-sky-600 leading-tight">
            Ihre TÜV-Prüfstelle in Bad Kreuznach
          </h2>

          <p className="mt-3 text-lg text-gray-700">
            Kompetent. Persönlich. Fair.
          </p>

          <p className="mt-4 mb-8 text-gray-600">
            Als offizieller TÜV Nord Partner bieten wir Ihnen professionelle
            Fahrzeugprüfungen mit Leidenschaft und Sachverstand.
          </p>

          {/* STATS */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 -ml-5">
            <button className="bg-white shadow-md px-4 py-2 rounded-lg text-center border animate-slide-up transition-all duration-300 transform hover:-translate-y-1 hover:translate-y-1">
              <h3 className="text-sky-600 font-bold text-lg">2000+</h3>
              <p className="text-sm text-gray-600 w-40 ml-20 xl:-ml-5 lg:-ml-5 ">Satisfied Customers</p>
            </button>

            <button className="bg-white shadow-md px-4 py-2 rounded-lg text-center border animate-slide-up transition-all duration-300 transform hover:-translate-y-1 hover:translate-y-1">
              <h3 className="text-sky-600 font-bold text-lg">100%</h3>
              <p className="text-sm text-gray-600 w-40 ml-20 xl:-ml-2 lg:-ml-2">Recommendation Rate</p>
            </button>

            <button className="bg-white shadow-md px-4 py-2 rounded-lg text-center border animate-slide-up transition-all duration-300 transform hover:-translate-y-1 hover:translate-y-1">
              <h3 className="text-sky-600 font-bold text-lg">8+</h3>
              <p className="text-sm text-gray-600">Years Experience</p>
            </button>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 lg:mt-10 md:mt-10 mt-10 xl:mt-5">
            <Link
             to="/jetzterminbuchen"            
            >
            <button className="bg-sky-950 text-white px-4 py-4 rounded-xl shadow-md hover:bg-blue-500 transition">
              <div class="flex gap-3">
                <svg
                  aria-hidden="true"
                  height={20}
                  width={20}
                  class=" fill-white e-font-icon-svg e-far-calendar-check"
                  viewBox="0 0 448 512"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M400 64h-48V12c0-6.627-5.373-12-12-12h-40c-6.627 0-12 5.373-12 12v52H160V12c0-6.627-5.373-12-12-12h-40c-6.627 0-12 5.373-12 12v52H48C21.49 64 0 85.49 0 112v352c0 26.51 21.49 48 48 48h352c26.51 0 48-21.49 48-48V112c0-26.51-21.49-48-48-48zm-6 400H54a6 6 0 0 1-6-6V160h352v298a6 6 0 0 1-6 6zm-52.849-200.65L198.842 404.519c-4.705 4.667-12.303 4.637-16.971-.068l-75.091-75.699c-4.667-4.705-4.637-12.303.068-16.971l22.719"></path>
                </svg>
                <span>Jetz Termin buchen</span>
              </div>
            </button>
            </Link>

            <div className="flex gap-3">
              <button className="bg-white border border-blue-900 px-4 py-4 rounded-lg hover:bg-sky-900 hover:text-white text-sky-900">
                <div className="flex gap-3">
                  <svg
                    aria-hidden="true"
                    class="e-font-icon-svg e-fas-tools fill-sky-950 hover:fill-white"
                    height={20}
                    width={20}
                    viewBox="0 0 512 512"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M501.1 395.7L384 278.6c-23.1-23.1-57.6-27.6-85.4-13.9L192 158.1V96L64 0 0 64l96 128h62.1l106.6 106.6c-13.6 27.8-9.2 62.3 13.9 85.4l117.1 117.1c14.6 14.6 38.2 14.6 52.7 0l52.7-52.7c14.5-14.6 14.5-38.2 0-52.7zM331.7 225c28.3 0 54.9 11 74.9 31l19.4 19.4c15.8-6.9 30.8-16.5 43.8-29.5 37.1-37.1 49.7-89.3 37.9-136.7-2.2-9-13.5-12.1-20.1-5.5l-74.4 74.4-67.9-11.3L334 98.9l74.4-74.4c6.6-6.6 3.4-17.9-5.7-20.2-47.4-11.7-99.6.9-136.6 37.9-28.5 28.5-41.9 66.1-41.2 103.6l82.1 82.1c8.1-1.9 16.5-2.9 24.7-2.9zm-103.9 82l-56.7-56.7L18.7 402.8c-25 25-25 65.5 0 90.5s65.5 25 90.5 0l123.6-123.6c-7.6-19.9-9.9-41.6-5-62.7zM64 472c-13.2 0-24-10.8-24-24 0-13.3 10.7-24 24-24s24 10.7 24 24c0 13.2-10.7 24-24 24z"></path>
                  </svg>
                  Unsere Leistungen
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SLIDER */}
        <div className="w-full lg:w-1/2 h-[400px] lg:ml-10 md:h-[500px]lg: h-auto relative overflow-hidden rounded-2xl xl:-ml-6 xl:mt-10">

  {/* SLIDER */}
  <Swiper
    modules={[Autoplay, EffectFade]}
    effect="fade"
    autoplay={{ delay: 5000 }}
    loop={true}
    className="w-full h-full"
  >
    {images.map((img, i) => (
      <SwiperSlide key={i}>
        <div
          className="w-full h-full bg-cover bg-center min-h-[400px] md:min-h-[500px] lg:min-h-[600px]"
          style={{ backgroundImage: `url(${img})` }}
        />
      </SwiperSlide>
    ))}
  </Swiper>

  {/* OVERLAY (LOWER Z) */}
  <div className="absolute inset-0 bg-black/30 z-0"></div>

  {/* 🔥 LOCATION BOX (HIGH Z) */}
  <div className="absolute bottom-6 cursor-pointer left-1/2 -translate-x-1/2 z-10 flex items-center gap-3 bg-white/90 backdrop-blur-md px-16 py-2 shadow-xl rounded-md">

    <svg
      className="w-5 h-5 text-blue-900"
      fill="currentColor"
      viewBox="0 0 384 512"
    >
      <path d="M172.3 501.7C26.97 291 0 269.4 0 192 0 85.96 85.96 0 192 0s192 85.96 192 192c0 77.4-26.97 99-172.3 309.7-9.5 13.8-29.9 13.8-39.4 0zM192 272c44.18 0 80-35.82 80-80s-35.82-80-80-80-80 35.82-80 80 35.82 80 80 80z" />
    </svg>

    <span className="text-blue-900 font-medium text-sm whitespace-nowrap ">
      Felix-Wankel-Str. 3, Bad Kreuznach
    </span>

  </div>

</div>
      </div>
    </section>
  );
};

export default HeroSection;
