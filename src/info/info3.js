import React,  {useState, useEffect } from 'react';
import "../App.css";
import AOS from 'aos';
import 'aos/dist/aos.css';
import DETOXIMG from '../images copy/detoxpg.png';
import Fruits from './fruits';
import './Info.css';
import botanicals from "../images copy/botanicals.png";
import Protocols from './Protocols';
import { useTranslation } from 'react-i18next'; // Import useTranslation hook
import { Button, Modal } from 'react-bootstrap';
const Info3 = () => {
  const { t } = useTranslation("common"); // Access translation function
  const [showModal, setShowModal] = useState(false);
  useEffect(() => {
      AOS.init({ duration: 1000, once: false }); // once:true means animation runs only once
    }, []);
  return (
    <div className='container'>
      <div data-aos="slide-right" className="container-blue">
      <h1 className='logotitle'>{t('Detox')}</h1>
      </div>
      
      <Fruits />
      
            <Button className="custom-btn" href="https://telehealth.decentmed.org/signup" target="_blank">
                      {t("Discover Holistic Providers")}
            </Button>
            <br></br>
                            <div className="container-blue">

      <br></br>
      <div className="collapsible"></div>

      <div data-aos="slide-right"><img className='FACTS' src={DETOXIMG} alt="logo" /></div>
      <br />
      <div className='pr'>
        <br />
        <p>
          {t('A detox cleanses the body. A water detox cleanse can flush out the body\'s toxins. The 3 day cleanse detox will restore your cells to ketosis. When detoxing, start with a water detox to flush toxins from the kidney and liver (not medical advice). A water detox helps the body to heal itself. Detoxification plays an integral role in Cellular regeneration and cellular rejuvenation - two components of wellness.')}
          <a href='https://gerson.org/'> {t('Cancer')}</a>
          {t('treatments globally like the Gerson Therapy and')}
          <a href='https://drsebiscellfood.com/'> {t('Dr. Sebi diet')}</a>
          {t('use forms of Detoxification to cleanse the body from toxins that cause cancer.')}
        </p>
        <div className="gridimag">
          <iframe
            className="rumble"
            src="https://rumble.com/embed/v6c31ja/?pub=4hu51y"
            frameBorder="0"
            allowFullScreen
            title="Rumble video player"
          />
          
        </div>
               
                  <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered className="custom-modal">
                <Modal.Header closeButton>
                  <Modal.Title>{t("Transcript")}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <p>{t("transcriptTxt")}</p>
                </Modal.Body>
                <Modal.Footer>
                  <Button variant="secondary" onClick={() => setShowModal(false)}>
                    {t("Close")}
                  </Button>
                </Modal.Footer>
              </Modal>
      </div>
 <a href="https://christophersorganicbotanicals.com/product-category/kratom/">
                                         <img className='gridimag' src={botanicals} alt='Ac' />
                                 </a>
      <div className="title-container">
        <Protocols />
      </div>
    </div>
    </div>
  );
}

export default Info3;
