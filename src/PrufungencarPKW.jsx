import React, { useState } from "react";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import BottomBar from "./BottomBar";
const PrufungencarPKW = () => {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(true);

  const [selectedCards, setSelectedCards] = useState([]);
  const cards = [
    {
      title: "Untersuchung von KFZ mit Gasantrieb zur HU hinzufügen",
      subtitle: "Nur Wiederholungsprüfung",
      price: "43,10€",
    },
    {
      title: "UVV-Prüfung zur HU hinzufügen",
      subtitle: "Gewerbliche KFZ ohne Sondereinrichtung",
      price: "5,00€",
    },
    {
      title: "BOKraft Prüfung zur HU hinzufügen",
      subtitle: "Für Fahrzeuge zur Personenbeförderung (Taxis, Mietwagen)",
      price: "22,00€",
    },
  ];

  const toggleCard = (index) => {
    setSelectedCards((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  // Back navigation
  const handleBack = () => {
    navigate(-1);
  };

  // If modal closed, render nothing
  if (!isOpen) return null;
  return (
    <>
  <div className="min-h-screen bg-black/30 flex items-center justify-center p-2 sm:p-4 overflow-y-auto overflow-hidden">

  {/* MODAL */}
  <div className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col xl:flex-row">

    {/* LEFT SIDE */}
    <div className="w-full xl:w-[270px] bg-[#f8f8f8] border-b xl:border-b-0 xl:border-r border-gray-200">

      <div className="flex flex-col items-center justify-center px-5 sm:px-6 py-8 sm:py-10 text-center">

        <h2 className="text-[18px] sm:text-[20px] font-semibold leading-snug">
          Auswahl von Zusatzprüfungen
        </h2>

        <p className="text-gray-500 mt-4 text-[13px] sm:text-[14px] leading-relaxed max-w-[250px]">
          Wählen Sie zusätzliche Prüfungen zu Ihrer Hauptuntersuchung.
        </p>
      </div>
    </div>

    {/* CENTER */}
    <div className="flex-1 flex flex-col border-b xl:border-b-0 xl:border-r border-gray-200 min-w-0">

      {/* HEADER */}
      <div className="min-h-[72px] border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">

        <h1 className="text-[18px] sm:text-[20px] font-semibold text-[#222] leading-snug">
          Optionale Zusatzprüfungen
        </h1>

        {/* CLOSE BUTTON */}
        <button
          onClick={handleClose}
          className="text-gray-600 hover:text-black transition shrink-0"
        >
          <X size={26} />
        </button>
      </div>

      {/* CONTENT */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-5 space-y-4">

        {cards.map((item, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition"
          >

            {/* LEFT CONTENT */}
            <div className="flex items-start gap-4 flex-1 min-w-0">

              {/* CHECKBOX */}
              <div
                onClick={() => toggleCard(index)}
                className={`w-5 h-5 mt-1 rounded-md border cursor-pointer flex items-center justify-center shrink-0 transition ${
                  selectedCards.includes(index)
                    ? "bg-sky-500 border-sky-500"
                    : "border-gray-300"
                }`}
              >
                {selectedCards.includes(index) && (
                  <span className="text-white text-xs">✓</span>
                )}
              </div>

              {/* TEXT */}
              <div className="min-w-0">
                <h3 className="text-[15px] sm:text-[17px] lg:text-[18px] font-medium text-[#1d1d1d] leading-snug break-words">
                  {item.title}
                </h3>

                <p className="text-[13px] sm:text-[14px] text-gray-500 mt-1 leading-relaxed break-words">
                  {item.subtitle}
                </p>
              </div>
            </div>

            {/* PRICE */}
            <div className="text-[#0094e8] font-semibold text-[16px] sm:text-[18px] self-end sm:self-center shrink-0">
              {item.price}
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="border-t border-gray-200 px-4 sm:px-6 lg:px-8 py-5">

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

          {/* BACK */}
          <button
            onClick={handleBack}
            className="flex items-center justify-center sm:justify-start gap-2 text-[16px] sm:text-[18px] font-medium w-full sm:w-auto"
          >
            <ArrowLeft size={20} />
            Zurück
          </button>

          {/* NEXT */}
          <button className="bg-[#0094e8] hover:bg-[#0083cf] transition px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-white text-[16px] sm:text-[18px] font-semibold flex items-center justify-center gap-3 w-full sm:w-auto">
            Weiter
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>

    {/* RIGHT SIDE */}
    <div className="w-full xl:w-[280px] bg-[#fafafa] flex flex-col">

      {/* HEADER */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center">

        <h2 className="text-[18px] sm:text-[20px] font-semibold">
          Zusammenfassung
        </h2>
      </div>

      {/* CONTENT */}
      <div className="flex-1 px-4 sm:px-6 py-6">

        <h3 className="text-[16px] sm:text-[18px] font-semibold leading-snug">
          PKW Hauptuntersuchung (inkl. AU)
        </h3>
      </div>

      {/* PRICE SECTION */}
      <div className="border-t border-gray-200 px-4 sm:px-6 py-5">

        <div className="flex items-center justify-between text-[14px] sm:text-[16px] mb-4 gap-3">
          <span className="break-words">HU (inkl. AU)</span>
          <span className="shrink-0">166,10€</span>
        </div>

        <div className="flex items-center justify-between font-bold text-[16px] sm:text-[18px] gap-3">
          <span>Gesamtpreis</span>
          <span className="shrink-0">166,10€</span>
        </div>
      </div>
    </div>
  </div>
</div>
    </>
  );
};

export default PrufungencarPKW;
