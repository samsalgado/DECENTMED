import React, {useState, useEffect} from 'react'
import Vitamins from './vitamins';
import Coachingvids from './coachingvids';
import ReactDOM from 'react-dom';
import HealthCoaching from './healthcoaching';
import amber from "../images copy/amber.png";
import './Info.css';
import gsap from "gsap";
import botanicals from "../images copy/botanicals.png";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import cdm from "../images copy/cdm.png";
import "./prevent.css";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useTranslation } from 'react-i18next';
import { Button, Modal } from 'react-bootstrap';
const PreventWellness = () => {
  const { t } = useTranslation("common");
  const learnmore = () => {
    window.location.href = 'https://decentmed.org/signup/provider'
  }   
useEffect(() => {
  gsap.registerPlugin(ScrollTrigger);

  // Title: fade + slide
  gsap.from(".logotitle", {
    scrollTrigger: {
      trigger: ".logotitle",
      start: "top 80%",
    },
    y: 100,
    opacity: 0,   // keep fade for text
    duration: 1,
    ease: "power2.out"
  });

  // Images: scale only (no transparency)
  gsap.from(".gridimag", {
    scrollTrigger: {
      trigger: ".gridimag",
      start: "top 85%",
    },
    scale: 0.8,   // zoom effect
    duration: 1,
    stagger: 0.3,
    ease: "back.out(1.7)"
  });
  // Buttons: fade + slide
}, []);
 useEffect(() => {
          AOS.init({ duration: 1000, once: false }); // once:true means animation runs only once
        }, []);
  const [showModal, setShowModal] = useState(false);
  return (
    <div className='container'>
      <div data-aos="slide-right" className="container-blue">

      <div className="title-container">
         <h1 className='logotitle'>{t('Preventive Wellness')}</h1>
         </div>
      </div>
      <div data-aos="slide-right" className="container-blue">
      <Vitamins />
       <Button className="custom-btn" href="https://telehealth.decentmed.org/signup" target="_blank">
   {t("Find Wellness Coaches")}
     </Button>
      </div>
       <a href="https://christophersorganicbotanicals.com/product-category/kratom/">
                                    <img className='gridimag' src={botanicals} alt='Ac' />
                                  </a>
       <div data-aos="slide-right" className="container-blue">
      <h1 className='center'>{t("Coaching Education: Health Coaches Near Me")}</h1>
        <div data-aos="slide-right" className="pr"> <a href="https://www.cdmhealthandwellness.com/" alt="CDM Health and Wellness"> <img className="gridimag" src={cdm} alt="CDM Health and Wellness" /> </a> </div>
        <div data-aos="slide-right" className="pr"> <a href="https://calendly.com/ambernacolle/15-30min?month=2026-03" alt="Amber Nacolle Caroll"> <img className="gridimag" src={amber} alt="CDM Health and Wellness" /> </a> </div>
  <iframe width="560" height="315" src="https://www.youtube.com/embed/n1aHgqpNZT0?si=8pvuw-pxNo63jR_V" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  <div data-aos="slide-right">
  <Coachingvids />
  </div>
  <br></br>
   
                {showModal && ReactDOM.createPortal(
                  
                  <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" className="transcriptt-modal">
                <Modal.Header closeButton>
                  <Modal.Title>{t("Transcript")}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <p>{t("johncraig")}</p>
                </Modal.Body>
                <Modal.Footer>
                  <Button variant="secondary" onClick={() => setShowModal(false)}>
                    {t("Close")}
                  </Button>
                </Modal.Footer>
              </Modal>,
              document.body
              )}
    <div>
                <h2>{t("What does a Life Coach do?")}</h2>
      <p className='pr'>-{t("Helps with Self-Awareness")}</p>
      <p className='pr'>-{t("Assists Emotional well-being")}</p>
      <p className='pr'>-{t("Offers Clarity and direction")}</p>
      <p className='pr'>-{t("Provides Stress reduction")}</p>
      <p className='pr'>-{t("Adds Confidence and personal growth")}</p>
      <p className='pr'>-{t("Supports to make aligned decisions")}</p>
      <p className='pr'>-{t("Offers Action plans, guidance and follow up")}</p>
      </div>
            <HealthCoaching />
            
            </div>
            <Button onClick={learnmore} target='_blank' className="custom-btn">
                {t('Providers: Signup Here')}
            </Button> 
    </div>
  );
}

export default PreventWellness;
