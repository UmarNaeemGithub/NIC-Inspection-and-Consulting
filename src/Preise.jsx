import BottomBar from "./BottomBar";
import Confirmation from "./Confirmation";
import Footer from "./Footer";

const Preise =()=>{
     const sections = [
    {
      title: "Haupt-und Abgasuntersuchung",
      subtitle: "(§29 StVZO)",
      items: [
        ["Motorrad", "98,00€"],
        ["Hauptuntersuchung bis 3,5t", "166,10€"],
        ["Hauptuntersuchung bis 7,5t", "205,00€"],
      ],
    },
    {
      title: "Anbauabnahme (§19.3 StVZO)",
      items: [
        ["Motorrad", "61,00€"],
        ["Stufe1"],
        ["Motorrad", "89,00€"],
         ["Stufe2"],
        ["KFZ und Anhänger bis 3,5t Stufe 1", "62,00€"],
         ["Stufe1"],
        ["KFZ und Anhänger bis 3,5t Stufe 2", "89,00€"],
        ["Stufe2"],
      ],
    },
    {
      title: "Oldtimergutachten (§23 StVZO)",
      items: [
        ["Motorrad", "89,00€"],
        ["KFZ und Anhänger bis 3,5t", "120,00€"],
      ],
    },
    {
      title: "Fahrzeuge zur Personenbeförderung (§41/42 BOKraft)",
      items: [
        ["Taxi, Mietwagen", "22,00€"],
        ["Kraftomnibus, Anhänger zur Personenbeförderung", "25,00€"],
        ["Taxi, Mietwagen", "41,00€"],
        ["Kraftomnibus, Anhänger zur Personenbeförderung", "41,00€"],
      ],
    },
    {
      title: "Gasantrieb Prüfung",
      items: [
        ["Gassystemeinbauprüfung (GSP)", "176,00€"],
        ["Gasanlagen Wiederholungsprüfung (GWP)", "55,00€"],
        ["Gasanlagen Wiederholungsprüfung (GWP) i.V.m. HU", "43,10€"],
      ],
    },
    {
        title: "UVV Prüfung",
        items:[
            ["Fahrzeug ohne Sondereinrichtungen", "5,00€" ],
            ["UVV Prüfung i.V.m. einer Prüfung nach §29 StVZO."]

        ],
    }
  ];

  return (
    <>
    <div className="min-h-screen bg-gray-300 py-10 px-4">
      <div className="max-w-xl mx-auto bg-white shadow-md overflow-hidden">
        
        {/* Top Header */}
        <div className="bg-sky-700 text-white text-center py-4 px-6 rounded-t-md">
          <h1 className="text-2xl font-bold">
            Auszug aus der Preisliste
          </h1>

          <p className="text-[12px] mt-1">
            Preise für Rheinland-Pfalz mit Gültigkeit ab 01.01.2025.
            Preise beinhalten 19% gesetzliche Mehrwertsteuer.
          </p>
        </div>

        {/* Sections */}
        {sections.map((section, index) => (
          <div key={index} className="px-8 py-8">
            
            {/* Section Heading */}
            <div className="flex items-center mb-6">
              <div className="flex-grow h-[1px] bg-sky-600"></div>

              <div className="px-4 text-center">
                <h2 className="text-[17px]  text-sky-950">
                  {section.title}
                </h2>

                {section.subtitle && (
                  <p className="text-[13px] text-gray-700">
                    {section.subtitle}
                  </p>
                )}
              </div>

              <div className="flex-1 h-[1px] bg-sky-600"></div>
            </div>

            {/* Items */}
            <div className="space-y-4">
              {section.items.map((item, i) => (
                <div
                  key={i}
                  className="flex justify-between items-end border-b border-dotted border-gray-400 pb-1"
                >
                  <span className="text-sm text-gray-700">
                    {item[0]}
                  </span>

                  <span className="text-sm font-medium text-gray-800">
                    {item[1]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
    <Confirmation/>
    <Footer/>
    <BottomBar/>
    </>
  )
}

export default Preise;
