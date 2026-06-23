import React from "react";
import { CreditCard, Banknote, Info, Car, Bike } from "lucide-react";
import Footer from "./Footer";
import BottomBar from "./BottomBar";
import { Link } from "react-router-dom";
import { useState } from "react";

const Services=()=> {
 
  return (
    <>
    <div className="w-full bg-gray-100 py-16 px-4 flex flex-col items-center overflow-hidden mb-20">
      
      {/* Heading */}
      <h1 className="text-sky-950 text-3xl md:text-4xl  text-center">
        Jetzt Termin vereinbaren - einfach, schnell, sicher
      </h1>

      <p className="text-sky-950 mt-4 text-center max-w-2xl">
        Buchen Sie Ihre nächste Prüfung bequem online – rund um die Uhr,
        in nur wenigen Klicks. Unser System bestätigt Ihren Wunschtermin sofort.
      </p>

      {/* Payment Bar */}
      <div className="xl:flex lg:flex items-center mt-8 rounded-xl overflow-hidden shadow-lg flex-wrap">
        
        {/* Left */}
        <div className="bg-[#143ba7] text-white px-6 py-3 flex items-center gap-2 xl:-ml-5 lg:-ml-5">
          <Info size={18} className="text-white bg-[#143ba7]" />
          <span className="font-medium">Zahlung vor Ort:</span>
        </div>

        {/* Right */}
        <div className="bg-white px-6 py-3 flex items-center gap-6 text-gray-700 xl:flex-row lg:flex-row flex-wrap">
          <div className="flex items-center gap-2">
            <CreditCard size={18} className="text-orange-500" />
            <span>EC/Giro</span>
          </div>

          <div className="flex items-center gap-2">
            <CreditCard size={18} className="text-orange-500" />
            <span>Kreditkarte</span>
          </div>

          <div className="flex items-center gap-2">
            <Banknote size={18} className="text-orange-500"/>
            <span>Barzahlung</span>
          </div>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl shadow-xl mt-12 w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 overflow-hidden">
        
        {/* Left Side */}
        <div className="bg-gray-100 flex flex-col items-center justify-center p-8 text-center border-r">
          
          <div className="w-16 h-16 bg-[#0f5b82] rounded-full flex items-center justify-center mb-4">
            {/*<Car className="text-white" size={28} />*/}
            <img src="https://nic-pruefstelle.de/wp-content/uploads/2025/07/favicon_dunkel-150x150.webp"/>
          </div>

          <h2 className="font-semibold text-lg mb-2">
            Service-Auswahl
          </h2>

          <p className="text-gray-500 text-sm">
            Bitte wählen Sie den gewünschten Service, für den Sie einen Termin vereinbaren möchten.
          </p>

          <div className="mt-20 flex flex-col">

          <span className="text-gray-500">Sie haben Fragen?</span>
          <Link 

          to="/whatsappschreiben"
          
          className="text-sky-800 underline underline-offset-4">WhatsApp schreiben</Link>
          </div>
        </div>

        {/* Right Side */}
        <div className="md:col-span-2 p-6">
          
          <h2 className="text-lg font-semibold mb-4">
            Dienstleistung auswählen
          </h2>

          {/* Option 1 */}
          <Link 
          to="/prufungenfurpkw"
          >
          <div className="border rounded-lg p-4 flex items-center gap-4 mb-4 hover:shadow-md cursor-pointer transition hover:border-blue-800 border-1">
            <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded">
            <img src="https://nic-pruefstelle.de/wp-content/uploads/2025/08/studio-photo-of-an-orange-sedan-in-a-white-backgro-2025-02-10-01-22-05-utc-konv-150x150.webp"/>
              {/*<Car size={24} />*/}
            </div>

            <div className="flex flex-col">
            
              <p className="font-medium">Prüfungen für PKW</p>
              <p className="text-sm text-gray-500">
                Personenkraftwagen bis 3,5t.
              </p>
              </div>
            
          </div>
          </Link>

          {/* Option 2 */}
          <div className="border rounded-lg p-4 flex items-center gap-4 hover:shadow-md cursor-pointer transition hover:border-blue-800 border-1">
            <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded">
              {/*<Bike size={24} />*/}
              <img src="https://nic-pruefstelle.de/wp-content/uploads/2025/08/illustration-of-transportation-sport-motorbike-rac-2025-02-10-09-12-35-utc-konv-150x150.webp"/>
            </div>
            <div className="flex flex-col">
              <p className="font-medium">Prüfungen für Motorräder</p>
              <p className="text-sm text-gray-500">
                Alle Prüfungen für Motorräder
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
    <Footer/>
    <BottomBar/>
    </>
  );
}

export default Services;