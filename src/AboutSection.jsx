import React from "react";

export default function AboutSection() {
  return (
    <div className="w-full bg-gray-100 py-16 px-4 flex justify-center overflow-hidden">
      
      <div className="max-w-6xl w-full grid md:grid-cols-2 items-center">
        
        {/* LEFT SIDE */}
        <div className="flex flex-col items-center md:items-start gap-6 -ml-32">
          
          {/* Image */}
         <img decoding="async" src="https://nic-pruefstelle.de/wp-content/uploads/elementor/thumbs/tuv-hauptuntersuchung-bad-kreuznach-00001-e1754050596742-r9m7ob86uawa62tfeeiam8hr9a6volpq3kdympx58w.webp" title="tuv-hauptuntersuchung-bad-kreuznach-00001" className="h-40 w-40 overflow-hidden object-cover rounded-full ml-32 xl:ml-44 lg:ml-44" alt="Portrait des Inhabers der TÜV Prüfstelle in Bad Kreuznach" loading="lazy"></img>

          {/* Buttons */}
          <div className="flex gap-4 flex-wrap xl:flex-row ml-32">

  {/* Button 1 */}
  <button className="flex items-center gap-3 bg-white text-sky-950 px-14 py-2 rounded-lg border-2 border-blue-600 transform hover:-translate-y-1 hover:translate-y-1">
    <svg className="h-5 w-5 text-blue-600" viewBox="0 0 512 512" fill="currentColor">
      <path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"/>
    </svg>
    TÜV Nord Partner
  </button>

  {/* Button 2 */}
  <button className="flex items-center gap-3 bg-white text-sky-950 px-10 py-2 rounded-lg border-2 border-blue-600 transform hover:-translate-y-1 hover:translate-y-1">
    <svg className="h-5 w-5 text-blue-600" viewBox="0 0 512 512" fill="currentColor">
      <path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"/>
    </svg>
    Langjährige Erfahrung
  </button>

  {/* Button 3 */}
  <button className="flex items-center gap-3 bg-white text-sky-950 px-10 py-2 rounded-lg border-2 border-blue-600 transform hover:-translate-y-1 hover:translate-y-1">
    <svg className="h-5 w-5 text-blue-600" viewBox="0 0 512 512" fill="currentColor">
      <path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"/>
    </svg>
    Modernste Ausstattung
  </button>

</div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white shadow-xl rounded-xl p-8 border border-blue-600 border-t-4 mt-10 xl:mt-10 lg:mt-10">
          
          {/* Top Row */}
          <div className="flex justify-between items-center mb-10 flex-wrap gap-5 xl:flex-row lg:flex-row">
            <h2 className="text-3xl text-sky-950">
            
          <span className="text-3xl text-sky-950 underline underline offest-8">Über</span>
            
            uns</h2>
            
            <button className="bg-sky-950 text-white px-6 py-2 rounded-lg">
              TÜV Nord Partner
            </button>
          </div>

          {/* Content */}
          <p className="text-gray-600 leading-relaxed">
            Als inhabergeführte Prüfstelle steht die NIC Inspection & Consulting GmbH 
            für Fahrzeugprüfungen mit Verantwortung und Augenmaß. Mit über 8 Jahren 
            Erfahrung, moderner Prüftechnik und einem klaren Anspruch an Qualität 
            sorgen wir dafür, dass Sie sicher und mit einem guten Gefühl unterwegs sind.
            <br /><br />
            Kfz-Prüfingenieur Nadjim Nawabi begleitet jede Prüfung persönlich – 
            gewissenhaft, transparent und immer mit dem Blick für das Wesentliche. 
            Uns ist wichtig, dass Sie sich verstanden fühlen: fair im Umgang, klar 
            in der Kommunikation und immer auf Augenhöhe.
          </p>

        </div>
      </div>
    </div>
  );
}