import React, {useState, useEffect} from "react";
import '../info/acu.css'; 
import '../info/Info.css';
import product from "../images copy/reviewss.png";
import Collapsible from 'react-collapsible';
import { Button, Modal } from'react-bootstrap';
import EsBenefits from "./eben";
import AOS from 'aos';
import 'aos/dist/aos.css';
import E from "./e";
import botanicals from "../images copy/botanicals.png";
import ren from "../images copy/reikiben.png";
import { Helmet } from "react-helmet";
import Topbar from "./topbar";
import Footer from "../footer";
import thc2 from  "../images copy/thc2.png";
import thc4 from  "../images copy/thc4.png";
import thc6 from  "../images copy/thc6.png";
import thc7 from  "../images copy/thc7.png";
import thc8 from  "../images copy/thc8.png";
import thc9 from  "../images copy/thc9.png";
import thc5 from "../images copy/thc5.png";
import thc1 from  "../images copy/thc1.png";
import thc3 from  "../images copy/thc3.png";
import ReactDOM from 'react-dom';
import { useTranslation } from "react-i18next";
export default function Energy () {
const {t} = useTranslation('common');
const [showModal, setShowModal] = useState(false);
const learnmore = () => {
    window.location.href = 'https://decentmed.org/signup/provider'
  }
   useEffect(() => {
        AOS.init({ duration: 1000, once: false }); // once:true means animation runs only once
      }, []);    
    return (
         <div style={{ textAlign: 'center', marginTop: 0, paddingTop: 0 }}>
                <Helmet>  {/* Add Helmet component */}
                    <title>{t("Intuitive Energy Healing")}</title>
        <meta property="og:title" content={t('Intuitive Energy Healing')} />
        <meta name="description" content={t("Seeking Energy Healing near me? Experience intuitive energy healing from around the world.")} />
        </Helmet>
                <header>
                    <Topbar />
                </header>
                   <div data-aos="slide-left" className="container-blue">

 <h1 className="logotitle">{t("Energy Healing")}</h1>
 </div>
<div style={{
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  margin: '20px 0'
}}>
  <div className="container-bbblue" style={{
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '20px',
    maxWidth: '1200px',
    width: '100%'
  }}>
    <div className='content-wrapper' style={{
      flex: '1',
      minWidth: '300px'
    }} data-aos="slide-right">
      <h2>{t("Tap into Remote Energy Healing")}</h2>
      <p className='pr'>-{t("Helps alleviate physical pain")}</p>
      <p className='pr'>-{t("Navigation through emotional distress")}</p>
      <p className='pr'>-{t("Clears monkey mind (anxiety) of the mind")}</p>
      <p className='pr'>-{t("Clearing major generational, conditions and illnesses")}</p>
      <div>
        <h2>{t("Shamanic Energy Work")}</h2>
                    <p className='pr'>{t("Earth-Based Shamanic Energy Work helps people explore deeper aspects of themselves through intention, guided journeys, breathwork, and spiritual energy.")}</p>
                    <p className='pr'>{t("This work is based on the understanding that some challenges have emotional, energetic, symbolic, or spiritual dimensions that may not be fully accessed through thinking alone. Through guided exploration, clients may gain insight, release limiting patterns, reconnect with their inner wisdom, and create meaningful change.")}</p>
                    <p className="pr">{t("This approach does not use plant medicines or substances. Instead, it uses sacred space, focused intention, breathwork, and guided journeys to support self-discovery, healing, and transformation.")}</p>
                    <p className="pr">{t("The goal is not to tell people what is true for them, but to help them access their own deeper knowing and understanding.")}</p>
      </div>
      <h2>{t("Reiki healing for chronic fear and anxiety")}</h2>
            <p className='pr'>{t("Reiki is a Japanese energy-based therapeutic technique used to support relaxation, reduce stress, and assist the body’s natural healing processes.")}</p>
            <p className='pr'>{t("The word Reiki comes from two Japanese terms: Rei, meaning 'higher wisdom' or 'universal intelligence', and Ki, meaning 'life force energy'. Together, Reiki refers to universal life energy.")}</p>
            <p className='pr'>{t("wen")}</p>
            <p className='pr'>{t("e")}</p>
            <p className='pr'>{t("During a session, a practitioner places their hands lightly on or just above specific areas of the body with the intention of supporting energetic balance. Reiki is believed to help regulate the nervous system, reduce physiological stress responses, and promote a state of deep relaxation. Many individuals report improved emotional balance, decreased anxiety, better sleep, and an overall sense of well-being following sessions.")}</p>
      <Button className="custom-btn" href="https://telehealth.decentmed.org/signup" target="_blank">{t("Try Energy Healing")}</Button>
        <iframe height="200px" width="100%" frameborder="no" scrolling="no" title="Stacy Theodossin DD" seamless src="https://player.simplecast.com/7c3a0915-ba46-4d06-93d8-b423a4de2039?dark=false"></iframe>
    </div>
    <div style={{
      flex: '1',
      minWidth: 'min(400px, 100%)',
      position: 'relative',
      paddingBottom: '56.25%',
      height: 0
    }}>
      
      <iframe 
        src="https://www.youtube.com/embed/W0Iyaw8x5RY?si=OXiFSa9-yhR5Q_vT" 
        width="100%" 
        height="100%" 
        frameBorder="0" 
        title="Embed recording" 
        allowFullScreen 
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          left: "0px",
          top: "0px",
          overflow: "hidden"
        }}
      />
     
    </div>
  </div>
</div>     

<div>
  
</div>
  <a href="https://christophersorganicbotanicals.com/product-category/kratom/">
                                         <img className='gridimag' src={botanicals} alt='Ac' />
                                 </a>

      <iframe width="560" height="315" src="https://www.youtube.com/embed/RoNbOhrSAMc?si=VDkJwYAwDABiU2Xw" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      <iframe width="560" height="315" src="https://www.youtube.com/embed/dmw4nDIS3ac?si=facb93zUWm9dOjDq" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
<div data-aos="slide-right" className="container-blue">
                  <h2>{t("Understanding Energy Healing")}</h2>
                         <iframe width="560" height="315" src="https://www.youtube.com/embed/e3GGVeTSWck?si=uWhIYFWo7h3SPJi_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                      <Button className="custom-btn" href="https://www.elite-cc.store/" target="_blank">{t("Try Energy Healing")}</Button>
       <br />
       <br />

       <iframe width="560" height="315" src="https://www.youtube.com/embed/RaPdlC93eQs?si=VgO4MP6kmKVtFRUO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                      <Button className="custom-btn" href="https://calendly.com/mgreenan89/30min?month=2026-12" target="_blank">{t("Try Energy Healing")}</Button>
       <br />
       <br />
       <iframe width="560" height="315" src="https://www.youtube.com/embed/Hjm_xTXwAgU?si=u85ZjUMCY9k1FXHu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                      <Button className="custom-btn" href="https://miracleinspirations.com/contact/" target="_blank">{t("Try Energy Healing")}</Button>
<br />
<br />
    <iframe width="560" height="315" src="https://www.youtube.com/embed/yO5iGzDw96s?si=rNNQbbjwcJHEKyo0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                      <Button className="custom-btn" href="https://schedulewithdeborahesplin.as.me/schedule/c8f159b0/category/%2520Begin%2520Here%252C%2520Free%2520Discovery%2520Chat/appointment/93141649/calendar/14072380?categories" target="_blank">{t("Try Energy Healing")}</Button>
<br />
<br />
                <div>
                  <br />
                  <br />
                <h2>{t("What is Shamanic Healing?")}</h2>
      <p className='pr'>-{t("Releasing liming beliefs and patterns")}</p>
      <p className='pr'>-{t("Connecting more deeply with the self, the higher self, the authentic self")}</p>
      <p className='pr'>-{t("Soul retrieval")}</p>
      <p className='pr'>-{t("Empowerment")}</p>
      <p className='pr'>-{t("Clarity around your life purpose")}</p>
      <p className='pr'>-{t("Releasing of energy blocks")}</p>
      <p className='pr'>-{t("Feeling more aligned and living from your true self")}</p>
      </div>
  <Collapsible
    trigger={
      <div className="collapsible-trigger">
        {t('Energy Work for PTSD Slide Deck')}
      </div>
    }
  >
    <E />
          <Button className="custom-btn" href="https://app.acuityscheduling.com/schedule/c8f159b0/appointment/93141649/calendar/14072380?categories[]=%20Begin%20Here%2C%20Free%20Discovery%20Chat" target="_blank">{t("Try Energy Healing")}</Button>

  </Collapsible>

  <div className="container-blue" style={{ maxWidth: '700px', margin: '20px auto' }}>
          <h2>{t("Understanding Quantum Energy Healing")}</h2>

    <p className='pr'>
      {t("Most profiles list modalities like a menu. Steven McCann works differently. His focus at Pathwalker Quantum Healing is what he calls \"The Gap\" — the space between knowing something intellectually and actually living it. His clients usually aren't new to this work; they've done therapy, read the books, had the insights. What's missing isn't another technique — it's integration. Steve's role is to guide that process, drawing on Reiki, Quantum Shifting, hypnosis, NLP, or shamanic practice as the moment calls for. The starting premise: you were never broken. Nothing needs fixing. What's needed is allowing.")}
    </p>
    <p className='pr'>
      {t("With a 12-year shamanic apprenticeship, Usui Reiki Master certification, and AWAKE School training, Steve brings real depth — but credentials aren't the pitch. What sets him apart is treating each person as already whole, and treating his job as clearing space for insight to finally become lived experience.")}
    </p>
    <div className="video-wrapper" style={{ margin: '20px auto' }}>
      <iframe
        width="560"
        height="315"
        src="https://www.youtube.com/embed/QYylvSvGgwQ"
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>
    </div>
    <Button className="custom-btn" href="https://pathwalkerquantumhealing.com/contact" target="_blank">{t("Work with Steven")}</Button>
  </div>

    <iframe width="560" height="315" src="https://www.youtube.com/embed/iA3DmEqtO1E?si=I8Tavmfvjo6x3_6k" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      <div>
      <iframe width="560" height="315" src="https://www.youtube.com/embed/CTmY6wEpTdA?si=1aGXOoQ7jGXH2Ub6" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
      <div className="vertical-video" style={{ maxWidth: '400px' }}>
       <iframe src="https://www.youtube.com/embed/nxlKG_b3W80?si=aaLnoaO8yAj9XXIF" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
      <br></br>
                <iframe width="560" height="315" src="https://www.youtube.com/embed/ugSZ9oeYm8c?si=bgDwSaZPqgYuXu9e" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                  {showModal && ReactDOM.createPortal(               
                  <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" className="transcriptt-modal">
                <Modal.Header closeButton>
                  <Modal.Title>{t("Transcript")}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                </Modal.Body>
                <Modal.Footer>
                  <Button variant="secondary" onClick={() => setShowModal(false)}>
                    {t("Close")}
                  </Button>
                </Modal.Footer>
              </Modal>,
              document.body)}

      <style jsx>{`
        @media (max-width: 768px) {
          .container-bbblue {
            flex-direction: column !important;
          }
          .content-wrapper {
            text-align: center !important;
          }
          .centered-video {
            max-width: 280px !important;
            margin-top: 20px !important;
            height: 200px !important;
          }
        }
      `}</style>
            <Collapsible trigger={<th className="collapsible-triggger">{t('Energy Healing Education')}</th>}>
              <tr>
                <img className='gridimage' src={thc1} alt='Energy Healer near me' />
                  <img className='gridimage' src={thc2} alt='Energy Healer near me' />
                  <img className='gridimage' src={thc3} alt='Energy Healer near me' />
                  <img className='gridimage' src={thc4} alt='Energy Healer near me' />
                  <img className='gridimage' src={thc5} alt='Energy Healer near me' />
                  <img className='gridimage' src={thc6} alt='Energy Healer near me' />
                  <img className='gridimage' src={thc7} alt='Energy Healer near me' />
                  <img className='gridimage' src={thc8} alt='Energy Healer near me' />
                  <img className='gridimage' src={thc9} alt='Energy Healer near me' />
              </tr>
        </Collapsible>
        <br></br>
        
           <a href="tel:+13163935162">
                <img className='gridimag' src={product} alt='The Flow of Feeling: Honoring Your Emotions at Work & in Life' />
                <figcaption>{t("Contact")}</figcaption>
                </a>
        <br></br>
          <div className='content-wrapper' style={{
      flex: '1',
      minWidth: '300px'
    }} data-aos="slide-right">
       <div className="row justify-content-center">
        <h2 style={{textAlign:"center"}}>{t("5 Benefits of Reiki")}</h2>
                   <a href="https://www.risingwithv.com/">
                        <img className='gridimag' src={ren} alt='5 Benefits of Reiki' />
                        </a>
        </div>
    </div>
        <div className="container-bbblue" style={{
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '20px',
    maxWidth: '1200px',
    width: '100%'
  }}>
    <div className='content-wrapper' style={{
      flex: '1',
      minWidth: '300px'
    }} data-aos="slide-right">
       <div className="row justify-content-center">
        <h2 style={{textAlign:"center"}}>{t("Benefits of Quantum Energy Healing Techniques")}</h2>
        <p className="per">1. {t("DNA Transformation on a cellular level for enhanced immune system function")}</p>
        <p className="per">2. {t("Reset your Biofield")}</p>
        <p className="per">3. {t("Expansion in consciousness")}</p>
        <p className="per">4. {t("Whole Body Healing")}</p>
        <p className="per">5. {t("Chemical free living")}</p>
        <p className="per">6. {t("Integrate body, mind, spirit as Multidimensional being")}</p>
        <p className="per">7. {t("Become your best self and biohack your life")}</p>
        <p className="per">8. {t("New Earth Wayshower")}</p>
        </div>
    </div>
     <div>
       <iframe width="560" height="315" src="https://www.youtube.com/embed/04ojko4ZzvE" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
          <Button className="custom-btn" href="https://calendly.com/mgreenan89/30min" target="_blank">{t("Try Quantum Energy Healing")}</Button>
        <div data-aos="slide-right">
        <EsBenefits />
        </div>
          <Button onClick={learnmore} className="custom-btn">
                                  {t('Providers: Signup Here')}
          </Button> 
               <footer>
              <Footer />
            </footer>
 </div>
        </div>
    )
}
