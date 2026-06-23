import React, { useState } from "react";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CardButtonthreeModal = () => {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(true);
  const [selectedCards, setSelectedCards] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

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
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleClose = () => setIsOpen(false);
  const handleBack = () => navigate(-1);

  if (!isOpen) return null;

  // ===== CALENDAR LOGIC =====
  const daysInMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();

  const startDay = new Date(
    selectedDate.getFullYear(),
    selectedDate.getMonth(),
    1
  ).getDay();

  const month = selectedDate.getMonth();
  const year = selectedDate.getFullYear();

  const changeMonth = (step) => {
    setSelectedDate(new Date(year, month + step, 1));
  };

  const renderCalendar = () => {
    const totalDays = daysInMonth(selectedDate);
    const blanks = Array(startDay).fill(null);
    const days = [...Array(totalDays).keys()].map((d) => d + 1);

    return [...blanks, ...days].map((day, i) => {
      if (!day) return <div key={i} />;
      const isSelected =
        selectedDate.getDate() === day &&
        selectedDate.getMonth() === month &&
        selectedDate.getFullYear() === year;

      return (
        <button
          key={i}
          onClick={() => setSelectedDate(new Date(year, month, day))}
          className={`p-3 rounded-lg text-sm border transition ${
            isSelected
              ? "bg-sky-500 text-white border-sky-500"
              : "hover:bg-gray-100"
          }`}
        >
          {day}
        </button>
      );
    });
  };

  return (
    <>
    <div className="min-h-screen bg-black/30 flex items-center justify-center p-2 sm:p-4 lg:p-5 overflow-y-auto">
      
      {/* MODAL */}
      <div className="w-full max-w-6xl bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row min-h-[600px]">
    
        {/* LEFT SIDE */}
        <div className="w-full lg:w-[270px] border-b lg:border-b-0 lg:border-r border-gray-200 bg-[#f8f8f8]">
          <div className="flex flex-col items-center justify-center py-8 px-6">
            <h2 className="text-[18px] sm:text-[20px] font-semibold text-center">
              Datum & Uhrzeit
            </h2>
    
            <p className="text-center text-gray-500 mt-3 text-[13px] sm:text-[14px]">
              Bitte wählen Sie Ihr gewünschtes Datum und die Uhrzeit.
            </p>
          </div>
        </div>
    
        {/* CENTER */}
        <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-gray-200 min-w-0">
    
          {/* HEADER */}
          <div className="min-h-[72px] border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 lg:px-10 py-4">
            <h1 className="text-[18px] sm:text-[20px] font-semibold text-[#222]">
              Datum & Uhrzeit auswählen
            </h1>
    
            <button
              onClick={handleClose}
              className="text-gray-600 hover:text-black transition"
            >
              <X size={26} />
            </button>
          </div>
    
          {/* CALENDAR CONTENT */}
          <div className="flex-1 px-4 sm:px-6 lg:px-10 py-6 overflow-x-auto">
    
            {/* Month Controls */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => changeMonth(-1)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <ArrowLeft size={20} />
              </button>
    
              <h2 className="text-base sm:text-lg font-semibold text-center">
                {selectedDate.toLocaleString("default", { month: "long" })}{" "}
                {year}
              </h2>
    
              <button
                onClick={() => changeMonth(1)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <ArrowRight size={20} />
              </button>
            </div>
    
            {/* WEEK DAYS */}
            <div className="grid grid-cols-7 text-center font-medium text-gray-500 mb-2 text-xs sm:text-sm gap-1">
              <div>Su</div>
              <div>Mo</div>
              <div>Tu</div>
              <div>We</div>
              <div>Th</div>
              <div>Fr</div>
              <div>Sa</div>
            </div>
    
            {/* CALENDAR GRID */}
            <div className="grid grid-cols-7 gap-1 sm:gap-2">
              {renderCalendar()}
            </div>
          </div>
    
          {/* FOOTER */}
          <div className="border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 py-5">
    
            {/* BACK */}
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-[16px] sm:text-[18px] font-medium w-full sm:w-auto justify-center sm:justify-start"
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
    
        {/* RIGHT SIDE */}
        <div className="w-full lg:w-[280px] bg-[#fafafa] flex flex-col">
    
          {/* HEADER */}
          <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 lg:px-8 flex items-center py-4">
            <h2 className="text-[18px] sm:text-[20px] font-semibold">
              Zusammenfassung
            </h2>
          </div>
    
          {/* CONTENT */}
          <div className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
            <h3 className="text-[16px] sm:text-[18px] font-semibold">
              PKW Oldtimergutachten
            </h3>
          </div>
    
          {/* PRICE */}
          <div className="border-t border-gray-200 px-4 sm:px-6 lg:px-8 py-5">
            <div className="flex justify-between text-[14px] sm:text-[16px] mb-4">
              <span>PKW Oldtimergutachten</span>
              <span>120,00€</span>
            </div>
    
            <div className="flex justify-between font-bold text-[16px] sm:text-[18px]">
              <span>Gesamtpreis</span>
              <span>120,00€</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default CardButtonthreeModal;