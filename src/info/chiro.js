import React from 'react'
import { useEffect } from 'react';
import "../App.css";
import './Info.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import botanicals from "../images copy/botanicals.png";
import chiroFR from '../images copy/IMG_9300.jpeg';
import betterhealthsolutions from '../images copy/drk.png';
import img2 from "../images copy/Screenshot 2025-10-29 at 2.54.20 PM.png";
import chiroES from '../images copy/IMG_9301.jpeg';
import chiroHI from '../images copy/IMG_9303.jpeg';
import tcnh from '../images copy/tcnh.png';
import review from '../images copy/reviewtcnh.png';
import chiroNL from '../images copy/IMG_9311.jpeg';
import reviewtcc from "../images copy/reviewtcc.png";
import tcc from "../images copy/tcc.png";
import Collapsible from 'react-collapsible';
import stats from '../images copy/stats.jpg';
import { Button } from 'react-bootstrap';
// import treats from '../images copy/IMG_8939.jpeg';
import chirotreat from '../images copy/chirotreats.png';
import chiropractorstats from '../images copy/chiropractor-stats.png';
import { useTranslation } from 'react-i18next';
import BloodSugar from './Bloodsugar';
const Chiro = () => {
  const { t } = useTranslation('common');
  const learnmore = () => {
    window.location.href = 'https://decentmed.org/signup/provider'
  }
    const l = () => {
    window.location.href = 'https://totalcarechiro.com/services/emsella-chair-therapy/'
  }
  useEffect(() => {
            AOS.init({ duration: 1000, once: false }); // once:true means animation runs only once
          }, []);
  return (
    <div className='container mobile-optimized'>
       <div data-aos="slide-right" className="container-blue">
      <h1 className="logotitle">{t("Chiropractic")}</h1>
      </div>
      <div data-aos="slide-right" className="container-bbblue" style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '20px'
      }}>
        <div data-aos="slide-right" className='content-wrapper' style={{
          flex: '1'
        }}>
          <p className="pr">{t("Chiropractors use hands-on spinal manipulation and other manual techniques to help restore mobility, relieve pain, and support the body’s natural ability to heal itself without drugs or surgery. People often seek chiropractic care for back pain, neck pain, headaches, and posture-related issues, especially those caused by sedentary lifestyles or physical stress. It’s also valued for promoting overall wellness and nervous system function. According to the American Chiropractic Association, over 35 million Americans visit a chiropractor each year, highlighting its popularity.")}</p>
          <p className="pr">
            {t('An estimated 65% of American adults seek care for neck or back pain in their lifetime. Extrapolating that figure, 36% of Americans do not know if surgery is effective for their pain. Chiropractic care is 40% (estimate) more effective for treating back pain. Chiropractors remove neurological interference and restore proper biomechanics to the spine. Moreover, chiropractic care supports the immune system, improves sleep, improves behavior, improves brain development, and benefits development in both adults and children.')}
          </p>
          <br></br>
          <Button className="custom-btn" href="https://telehealth.decentmed.org/signup" target="_blank">
            {t("Get Chiropractic Care")}
          </Button>
        </div>
        <div><img src={stats} className="gridimage" alt="logo" style={{
          maxWidth: '400px',
          width: '100%',
          height: 'auto'
        }} /></div>
      </div>
      <style jsx>{`
      @media (max-width: 768px) {
        .container-bbblue {
          flex-direction: column !important;
        }
        .content-wrapper {
          text-align: center !important;
        }
        .gridimag {
          max-width: 280px !important;
          margin-top: 20px !important;
        }
      }
    `}</style>
       <div data-aos="slide-right" className="container-blue">

      <h2>{t("EMSELLA® Chair Treatment")}</h2>   
      <p>
        {t("Our exciting new EMSELLA® Chair Therapy treats incontinence, and aids in improving sexual function for men and women. Join the movement toward a treatment for these issues without the high cost, risk, pain, and recovery time of surgery and without drugs!")}
</p>    
<div className='gridimage'>
              <iframe
              height="515"
              src="https://www.youtube.com/embed/GADF0I8Kckw?si=G3N_1fmM8mr4l8Xk" 
              title="Patient Acquisition Engine Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{
                maxWidth: '550px',
                width: '100%',
                height: '400px'
              }}    
            />
           
            </div>
             <Button onClick={l} className="custom-btn">
                        {t('Learn More')}
                      </Button>
                      <br />
                       <br />
                         <a href="https://christophersorganicbotanicals.com/product-category/kratom/">
                                         <img className='gridimag' src={botanicals} alt='Ac' />
                                 </a>
      <div data-aos="slide-right" className="title-container">
        <table className="collapsibles-table">
          <tbody>
            <div id="clinics">
         <Collapsible trigger={<h3 className="collapsible-trigger">{t("Lower Blood Sugar")}</h3>}>
  <BloodSugar />
</Collapsible>
           <Collapsible trigger={<h3 className="collapsible-trigger">{t('Kansas City Chiropractic')}</h3>}>
  <div className="row">
    <div className="col-12 col-md-6 mb-3">
            <h1>{t('Kansas City Chiropractic')}</h1>
      <a href="tel:+19133838505">
        <img src={tcc} alt="Total Care Chiropractic" style={{
          width: '100%',
          maxWidth: '550px',
          height: 'auto',
          objectFit: 'contain'
        }} />
      </a>
    </div>
    <div className="col-12 col-md-6 mb-3">
      <a href="tel:+19133838505">
        <img src={reviewtcc} alt="Total Care Chiropractic Review" style={{
          width: '100%',
          maxWidth: '550px',
          height: 'auto',
          objectFit: 'contain'
        }} />
      </a>
      </div>
       <div className='gridimage'>
              <iframe
              height="515"
              src="https://www.youtube.com/embed/x-p50YGASDY?si=TWUQBMQJJr79s4sy"
              title="Patient Acquisition Engine Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{
                maxWidth: '550px',
                width: '100%',
                height: '400px'
              }}    
            />
            </div>
  </div>
</Collapsible>

<Collapsible trigger={<h3 className="collapsible-trigger">{t('Chiropractic Saint Louis')}</h3>}>
  <div className="row">
    <div className="col-12 col-md-6 mb-3">
            <h1>{t('Chiropractic Saint Louis')}</h1>
      <a href="tel:+16367245757">
        <img src={tcnh} alt="The Center for Natural Health" style={{
          width: '100%',
          maxWidth: '550px',
          height: 'auto',
          objectFit: 'contain'
        }} />
      </a>
    </div>

    <div className="col-12 col-md-6 mb-3">
      <a href="tel:+16367245757">
        <img src={review} alt="Better Health Solutions" style={{
          width: '100%',
          maxWidth: '550px',
          height: 'auto',
          objectFit: 'contain'
        }} />
      </a>
    </div>
    </div>                                        
</Collapsible>
<Collapsible trigger={<h3 className="collapsible-trigger">{t('Scottsdale Chiropractic')}</h3>}>
  <div className="row">
    <div className="col-12 col-md-6 mb-3">
      <h1>{t('Scottsdale Chiropractic')}</h1>
      <a href="tel:+14809456900">
        <img src={betterhealthsolutions} alt="Better Health Solutions" style={{
          width: '100%',
          maxWidth: '550px',
          height: 'auto',
          objectFit: 'contain'
        }} />
      </a>
    </div>

    <div className="col-12 col-md-6 mb-3">
      <a href="tel:+14809456900">
        <img src={img2} alt="Better Health Solutions" style={{
          width: '100%',
          maxWidth: '550px',
          height: 'auto',
          objectFit: 'contain'
        }} />
      </a>
    </div>
    </div>                                        
</Collapsible>
            </div>
          </tbody>
        </table>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .row > div {
            text-align: center;
          }
          .row img {
            max-width: 350px !important;
          }
        }
      `}</style>

      <div id="benefits">
        <Collapsible trigger={<h3 className="collapsible-trigger">{t('Chiropractic Benefits')}</h3>}>
          <tr className="image-contain">
            <img alt='' />
            <img src={chiropractorstats} alt='' />
            <img src={chirotreat} alt='' />
            <img src={chiroNL} alt='' />
            <img src={chiroHI} alt='' />
            <img src={chiroES} alt='' />
            <img src={chiroFR} alt='' />
            <img alt='' />
          </tr>
        </Collapsible>
      </div>
       <Button onClick={learnmore} className="custom-btn">
                        {t('Providers: Signup Here')}
                      </Button>  
      </div>
    </div>
  )
}

export default Chiro;
