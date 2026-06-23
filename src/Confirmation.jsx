import { Link } from "react-router-dom";
const Confirmation = () => {
  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-sky-800 text-white flex-col gap-3">
      <div className="text-center max-w-2xl px-4 flex relative">
        {/* Heading */}

        <h1 className="text-xl font-bold text-white border border-gray-200 px-6 py-3 rounded-full shadow-md transition duration-300 flex items-center gap-2">
          <svg
            aria-hidden="true"
            className="h-5 w-5 fill-white absolute top-4 left-8 "
            viewBox="0 0 512 512"
          >
            <path d="M466.5 83.7l-192-80a48.15 48.15 0 0 0-36.9 0l-192 80C27.7 91.1 16 108.6 16 128c0 198.5 114.5 335.7 221.5 380.3 11.8 4.9 25.1 4.9 36.9 0C360.1 472.6 496 349.3 496 128c0-19.4-11.7-36.9-29.5-44.3zM256.1 446.3l-.1-381 175.9 73.3c-3.3 151.4-82.1 261.1-175.8 307.7z"></path>
          </svg>

          <span className="ml-6">TÜV PRÜFSTELLE</span>
        </h1>
      </div>

      {/* Subheading */}
      <h2 className="text-2xl font-semibold text-sky-900 mb-4 text-white ml-8">
        Vereinbaren Sie jetzt Ihren Prüftermin
      </h2>

      {/* Description */}
      <p className="text-gray-600 mb-8 text-white ml-8">
        Schnell, zuverlässig und geprüft nach höchsten Standards. Wir sind Ihr
        Partner für alle Fahrzeugprüfungen in Bad Kreuznach.
      </p>

      {/* Buttons */}
      <div className="flex justify-center gap-4 flex-wrap">
        <Link
        to="/terminvereinbaren"
        >
        <button className="bg-white text-sky-950 animate-pulse px-6 py-3 rounded-lg shadow-md transition duration-300 transform hover:-translate-y-1 hover:translate-y-1">
          Termin vereinbaren
        </button>
        </Link>

        <div className=" transition-all duration-300 transform hover:-translate-y-1 hover:translate-y-1">

        <Link

        to="/whatsappschreiben"
        
        >

        <button className="border border-gray-200 px-6 py-3 rounded-lg shadow-md transition duration-300 relative hover:bg-green-500">
          <span class="elementor-button-icon">
				<svg aria-hidden="true" class="e-font-icon-svg e-fab-whatsapp h-4 w-4 absolute top-4 fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path></svg></span>
          <span className="ml-6">WhatsApp schreiben</span>
        </button>
        </Link>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
