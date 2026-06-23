import { useEffect, useState} from "react";

const testimonials = [
  { text: "„War zur Hauptuntersuchung bei der NIC Prüfstelle. Alles lief schnell, professionell und kundenfreundlich. Ich habe kurzfristig einen Termin über die Webseite gebucht Habe direkt eine Bestätigung erhalten und konnte den Termin per Klick in meinem Kalender übernehmen – echt praktisch….Klare Empfehlung!", name: "Michelle M." },
  { text: "„Ich bin sehr zufrieden mit dieser TÜV-Stelle. Besonders hervorheben möchte ich den Prüfer: Er ist äußerst freundlich, nimmt sich wirklich Zeit und erklärt jeden Schritt verständlich und nachvollziehbar. So fühlt man sich nicht einfach „abgefertigt“, sondern ernst genommen und gut betreut. …", name: "Ali O." },
  { text: "„War heute beim TÜV und der Prüfer war wirklich super. Total nett, geduldig und einfach sympathisch. Die Prüfung lief schnell und entspannt, ich hab mich richtig gut aufgehoben gefühlt. Absolut empfehlenswert „abgefertigt“, sondern ernst genommen und gut betreut", name: "Milena P." },
  { text: "„Top Service und direkt einen Termin bekommen", name: "Dennis V." },
  { text: "Absolute Spitzenleistung – Kompetenz und Service auf höchstem Niveau Ich war schon mehrfach mit verschiedenen Dienstleistungen des TÜV Nords in Kontakt – sei es bei der Fahrzeuguntersuchung, technischen Prüfungen oder Zertifizierungen – und wurde jedes Mal positiv überrascht! …“", name: "Yama R" },
  { text: "Top Service, Immer wieder Gern, Sehr Nett und Freundlich, Weiß was er macht Komme immer wieder gerne und werde ihn überall weiterempfehlen", name: "Adrian K." },
];

//Group into 3
const chunkArray = (arr, size) => {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};

const grouped = chunkArray(testimonials, 3);

//Clone first slide for smooth loop
const slides = [...grouped, grouped[0]];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [noTransition, setNoTransition] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Reset instantly after last clone
  useEffect(() => {
    if (index === slides.length - 1) {
      setTimeout(() => {
        setNoTransition(true);
        setIndex(0);
      }, 1000);

      setTimeout(() => {
        setNoTransition(false);
      }, 1100);
    }
  }, [index]);

  return (
    <div className="w-full bg-gray-100 py-16 overflow-hidden">
      <h2 className="text-sky-950 text-center mb-5 text-4xl">Was unsere Kunden sagen</h2>
      <h2 className="text-center mb-10 text-gray-600"> Als TÜV Nord Partner steht für uns Fachkompetenz und Fairness an erster Stelle. Lesen Sie, wie Kunden ihre Prüfung bei uns erlebt haben. </h2>
      
      {/* Slider */}
      <div className="overflow-hidden max-w-6xl mx-auto">
        <div
          className={`flex ${
            noTransition ? "" : "transition-transform duration-1000 ease-in-out"
          }`}
          style={{
            transform: `translateX(-${index * 100}%)`,
          }}
        >
          {slides.map((group, i) => (
            <div key={i} className="xl:min-w-full lg:min-w-full flex gap-6 px-4">
              {group.map((item, j) => (
                <div
                  key={j}
                  className="bg-white rounded-xl shadow-md p-6 w-1/3 flex flex-col justify-between h-full"
                >
                  <svg aria-hidden="true" className="e-font-icon-svg e-fas-quote-left h-5 xl:-ml-72 lg:-ml-72 fill-gray-300 " viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M464 256h-80v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8c-88.4 0-160 71.6-160 160v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48zm-288 0H96v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8C71.6 32 0 103.6 0 192v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48z"></path></svg>
                  <p className="text-gray-600 mb-4 flex-grow">{item.text}</p>

                  <div className="flex text-yellow-400 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-900 rounded-full">
                      <svg aria-hidden="true" className="e-font-icon-svg e-fas-user fill-white h-5 ml-2" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z"></path></svg>
                    </div>
                    <span>{item.name}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/*FIXED DOTS */}
      <div className="flex justify-center mt-6 gap-2">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full ${
              i % grouped.length === index % grouped.length
                ? "bg-blue-900"
                : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
