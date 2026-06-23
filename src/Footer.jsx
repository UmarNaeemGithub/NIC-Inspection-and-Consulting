const Footer = () =>{
    return(
        <>
    <footer className="bg-white shadow-mg text-gray-700 py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Logo and Description */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <img
          src="https://nic-pruefstelle.de/wp-content/uploads/2025/07/NIC_gmbh_logo_dunkel_400x.webp"
          height={160}
          width={160}
          className="md:w-28"
        />
          </div>
          <p className="text-sm leading-relaxed">
            Ihre erfahrene KFZ Prüfstelle in Bad Kreuznach – zuverlässig & unabhängig geprüft.
            Hauptuntersuchungen, Änderungsabnahmen & mehr.
          </p>
        </div>

        {/* Menü */}
        <div>
          <h3 className="text-gray-900 mb-3">Menü</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-blue-600 cursor-pointer">Startseite</li>
            <li className="hover:text-blue-600 cursor-pointer">Leistungen</li>
            <li className="hover:text-blue-600 cursor-pointer">Preise</li>
            <li className="hover:text-blue-600 cursor-pointer">Kundenstimmen</li>
            <li className="hover:text-blue-600 cursor-pointer">Kontakt & Anfahrt</li>
            <li className="hover:text-blue-600 cursor-pointer">Über Uns</li>
          </ul>
        </div>

        {/* Prüfungen */}
        <div>
          <h3 className="text-gray-900 mb-3">Prüfungen</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-blue-600 cursor-pointer">Hauptuntersuchung (HU)</li>
            <li className="hover:text-blue-600 cursor-pointer">Abgasuntersuchung (AU)</li>
            <li className="hover:text-blue-600 cursor-pointer">Anbauabnahme</li>
            <li className="hover:text-blue-600 cursor-pointer">Oldtimergutachten</li>
            <li className="hover:text-blue-600 cursor-pointer">Gasanlagenprüfung</li>
            <li className="hover:text-blue-600 cursor-pointer">UVV-Prüfungen</li>
          </ul>
        </div>

        {/* Location */}
        <div>
          <h3 className="text-gray-900 mb-3">Standort & Öffnungszeiten</h3>
          <p className="text-sm mb-3">
            Felix-Wankel-Str 3 <br />
            55545 Bad Kreuznach
          </p>

          <p className="text-sm mb-3">
            Di: 08:00 – 12:00 Uhr <br />
            Do: 16:00 – 19:00 Uhr
          </p>

          <div className="flex gap-5">

          <p className="text-sm flex items-center gap-2 cursor-pointer">
             <svg aria-hidden="true" class="e-font-icon-svg e-fas-phone-alt h-4 w-4 fill-gray-900" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z"></path></svg>
          </p>
          <span>+491725721971</span>
          </div>
        </div>

      </div>
      
    </footer>
  
        </>
    )

}
export default Footer;