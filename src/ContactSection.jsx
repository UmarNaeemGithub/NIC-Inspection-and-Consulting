import React from "react";

export default function ContactSection() {
  return (
    <>
    <h2 className="text-sky-950 text-4xl text-center mt-10 mb-32">Kontakt & Anfahrt</h2>
      <div className="w-full bg-gray-100 py-16 px-4 flex justify-around h-1/2 mb-24">
      
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-start">
        
        {/* LEFT SIDE */}
        <div className="space-y-8">
          
          {/* Address */}
          <div className="flex gap-4">
            <div className="text-blue-600 text-2xl">
              <svg aria-hidden="true" class="e-font-icon-svg e-fas-map-marker-alt h-8 w-8 fill-blue-600" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg"><path d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z"></path></svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-sky-800">Adresse:</h3>
              <p className="text-gray-600">
                Felix-Wankel-Str. 3 <br />
                55545 Bad Kreuznach
              </p>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="flex gap-4">
            <div className="text-blue-600 text-2xl">
              <svg aria-hidden="true" class="e-font-icon-svg e-fas-clock h-8 w-8 fill-blue-600" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256,8C119,8,8,119,8,256S119,504,256,504,504,393,504,256,393,8,256,8Zm92.49,313h0l-20,25a16,16,0,0,1-22.49,2.5h0l-67-49.72a40,40,0,0,1-15-31.23V112a16,16,0,0,1,16-16h32a16,16,0,0,1,16,16V256l58,42.5A16,16,0,0,1,348.49,321Z"></path></svg>	
            </div>
            <div>
              <h3 className="font-semibold text-lg text-sky-800">Öffnungszeiten:</h3>
              <p className="text-gray-600">
                Dienstag: 08:00 - 12:00 Uhr <br />
                Donnerstag: 16:00 - 19:00 Uhr <br />
                <span className="italic">oder nach Vereinbarung</span>
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex gap-4">
            <div className="text-blue-600 text-2xl text-blue">
              <svg aria-hidden="true" class="e-font-icon-svg e-fas-phone-alt h-8 w-8 fill-blue-600" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z"></path></svg>
			</div>
            
            <div className="flex flex-col">
              <h3 className="font-semibold text-lg text-sky-800">Telefon:</h3>
              <p className="text-gray-600">+49 172 5721971</p>
            </div>
          </div>
          

          {/* Email */}
          <div className="flex gap-4">
            <div className="text-blue-600 text-2xl">
              <svg aria-hidden="true" class="e-font-icon-svg e-fas-envelope h-8 w-8 fill-blue-600" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"></path></svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-sky-800">E-Mail:</h3>
              <p className="text-gray-600">kontakt@nic-pruefstelle.de</p>
            </div>
          </div>
          

          {/* Image */}
          <div className="mt-6">
          <img loading="lazy" decoding="async" width="400" height="400" src="https://nic-pruefstelle.de/wp-content/uploads/2025/08/tuv-pruefstelle-bad-kreuznach-00023-768x512.webp" class="attachment-medium_large size-medium_large wp-image-729 rounded-lg" alt="Der Inhaber der NIC TÜV Prüfstelle in Bad Kreuznach lächelt in die Kamera" srcset="https://nic-pruefstelle.de/wp-content/uploads/2025/08/tuv-pruefstelle-bad-kreuznach-00023-768x512.webp 768w, https://nic-pruefstelle.de/wp-content/uploads/2025/08/tuv-pruefstelle-bad-kreuznach-00023-300x200.webp 300w, https://nic-pruefstelle.de/wp-content/uploads/2025/08/tuv-pruefstelle-bad-kreuznach-00023-1024x683.webp 1024w, https://nic-pruefstelle.de/wp-content/uploads/2025/08/tuv-pruefstelle-bad-kreuznach-00023.webp 1200w" sizes="(max-width: 768px) 100vw, 768px"></img>
          
        </div>
        </div>


        {/* RIGHT SIDE (MAP) */}
        <div className="w-full h-[450px] rounded-xl overflow-hidden shadow-md">
          <iframe
            title="map"
            src="https://www.google.com/maps?q=Felix-Wankel-Straße%203%2C%2055545%20Bad%20Kreuznach&output=embed"
            className="w-full h-full border-0"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

      </div>
      </div>
      </>
    
  );
}