import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Preise from "./Preise";
import Home from "./Home";
import Navbar from "./Navbar";
import Startseite from "./Startseite";
import Termin from "./Termin";
import JetzTerminBuchen from "./JetztTerminBuchen";
import PrufungencarPKW from "./PrufungencarPKW";
import TerminVereinbaren from "./TerminVereinbaren";
import WhatsappSchreiben from "./WhatsappSchreiben";
import OnlineTerminvereinbarung from "./OnlineTerminvereinbarung";
import CardButtononeContent from "./CardButtononeContent";
import CardButtontwoContent from "./CardButtontwoContent";
import CardButtonthreeContent from "./CardButtonthreeContent";
import CardButtononeModal from "./CardbuttontwoModal";
import CardButtontwoModal from "./CardbuttontwoModal";
import CardButtonthreeModal from "./CardButtonthreeModal";
import PrufungenfurPKW from "./PrufungenfurPKW";

function App() {
  return (
    <>
      
      <div className="pt-10">
        <BrowserRouter>
        <Navbar/>

        <Routes>
        <Route path="/" element={<Home />} />
            
        <Route path="/preise" element={<Preise/>} />
        <Route path="/startseite" element={<Startseite/>} />
        <Route path="/termin" element={<Termin/>} />
        <Route path="/jetzterminbuchen" element={<JetzTerminBuchen/>} />
        <Route path ="/prufungenPKW" element={<PrufungencarPKW/>}/>
        <Route path="/terminvereinbaren" element={<TerminVereinbaren/>}/>
        <Route path="/whatsappschreiben" element={<WhatsappSchreiben/>}/>
        <Route path="/onlineterminvereinbarung" element={<OnlineTerminvereinbarung/>}/>
        <Route path="/cardbuttononecontent" element={<CardButtononeContent/>}/>
        <Route path="/cardbuttontwocontent" element={<CardButtontwoContent/>}/>
        <Route path="/cardbuttonthreecontent" element={<CardButtonthreeContent/>}/>
        <Route path="/cardbuttontwomodel" element={<CardButtontwoModal/>}/>
        <Route path="/cardbuttonmodalthree" element={<CardButtonthreeModal/>}/>
        <Route path="/prufungenfurpkw" element={<PrufungenfurPKW/>}/>
       
        </Routes>
        </BrowserRouter>
        
      </div>
    </>
  );
}

export default App;
