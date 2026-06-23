import { Link} from "react-router-dom";
import { useState } from "react";



const Cards = () => {
   
  return (
    <>
    <div className="bg-slate-200 w-full">
    <h2 className="text-center text-4xl text-sky-950 font-normal mb-20 pt-20">Häufig gebuchte Leistungen</h2>
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {/* CARD */}
      <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200 animate-slide-up transition-all duration-300 transform hover:-translate-y-1 hover:translate-y-1 hover:border-sky-700">
        <div className="w-full h-52">
          <img
            src="https://nic-pruefstelle.de/wp-content/uploads/2025/08/tuv-pruefstelle-bad-kreuznach-00024-768x512.webp"
            alt="TÜV Inspection"
            className="w-full h-full object-cover"
          />
        </div>

        {/* CONTENT */}
        <div className="p-6 flex flex-col items-center text-center">
          <h2 className="text-lg md:text-xl text-sky-950 text-light">
            Hauptuntersuchung PKW (inkl. AU)
          </h2>

          

          <div className="mt-4">
            <span className="text-2xl font-bold text-sky-700">ab 166,10 €</span>
          </div>

          <p className="mt-3 text-sm text-gray-600 text-light  leading-relaxed">
            Gesetzlich vorgeschriebene Prüfung nach §29 StVZO für Kraftfahrzeuge.Wahlweise mit UVV, BOKraft oder Gasanlagen Wdh.-Prüfung.
          </p>

          
          <Link
          to="/cardbuttononecontent"
          >
          <button className="mt-6 border border-sky-950 bg-white hover:bg-sky-700 hover:text-white text-sky-950 px-6 py-3 rounded-lg shadow-md transition duration-300 w-52">
            Termin buchen
          </button>
          </Link>
        </div>
 
      </div>
   
      <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200 animate-slide-up transition-all duration-300 transform hover:-translate-y-1 hover:translate-y-1 hover:border-sky-700">
        <div className="w-full h-52">
          <img
            src="https://nic-pruefstelle.de/wp-content/uploads/2025/08/tuv-pruefstelle-bad-kreuznach-00020.webp"
            alt="TÜV Inspection"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 flex flex-col items-center text-center">
          <h2 className="text-lg md:text-xl text-sky-950 text-light">
           Anbauabnahme
          </h2>

          

          <div className="mt-4">
            <span className="text-2xl font-bold text-sky-700">ab 62,00 €</span>
          </div>

          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            Gesetzlich vorgeschriebene Prüfung nach §29 StVZO für
            Kraftfahrzeuge.
          </p>
          <Link
          to="/cardbuttontwocontent"
          >
          <button className="mt-10 bg-white text-sky-950 border border-sky-950 hover:bg-sky-700 hover:text-white px-6 py-3 rounded-lg shadow-md transition duration-300 w-52">
            Termin buchen
          </button>
          </Link>
        </div>
      </div>

      <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200 animate-slide-up transition-all duration-300 transform hover:-translate-y-1 hover:translate-y-1 hover:border-sky-700">
        <div className="w-full h-52">
          <img
            src="https://nic-pruefstelle.de/wp-content/uploads/2025/08/oldtimergutachten-bad-kreuznach-konv-768x512.webp"
            alt="TÜV Inspection"
            className="w-full h-full object-cover"
          />
        </div>

        {/* CONTENT */}
        <div className="p-6 flex flex-col items-center text-center">
          <h2 className="text-lg md:text-xl text-sky-950">
            Oldtimergutachten
          </h2>

          

          <div className="mt-4">
            <span className="text-2xl font-bold text-sky-700">ab 120,00 €</span>
          </div>

          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            Gesetzlich vorgeschriebene Prüfung nach §29 StVZO für
            Kraftfahrzeuge.
          </p>
          <Link
          to="/cardbuttonthreecontent"
          >
          <button className="mt-10 border border-sky-950 text-sky-950 bg-white hover:bg-sky-700 hover:text-white px-6 py-3 rounded-lg shadow-md transition duration-300 w-52">
            Termin buchen
          </button>
          </Link>
        </div>
      </div>
       
    </div>
    <h2 className="text-sky-950 text-center pb-32 mt-10">Alle Preise beinhalten 19% Mehrwertsteuer</h2>
    
    </div>
   
    </>
  );
};

export default Cards;
