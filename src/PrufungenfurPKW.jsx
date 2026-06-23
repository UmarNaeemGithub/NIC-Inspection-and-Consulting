import { Link } from "react-router-dom";
const PrufungenfurPKW = () =>{
    return(
        <>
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
    
        </>
    )
}

export default PrufungenfurPKW;