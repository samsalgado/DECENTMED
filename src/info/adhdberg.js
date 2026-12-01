import React from "react";
import './Info.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import "../App.css";
import botanicals from "../images copy/botanicals.png";
import { Button} from'react-bootstrap';
import { useTranslation } from "react-i18next";
import adhd from "../images copy/adhd.png";
const Adhdberg = () => {
const {t} = useTranslation('common');
 useEffect(() => {
              AOS.init({ duration: 1000, once: false }); // once:true means animation runs only once
            }, []);
    return (
        <div>
      <div className='container mobile-optimized'>
       <div data-aos="slide-right" className="container-blue">
       <h1
  className="logotitle"
>
          {t('ADHD Iceberg')}</h1>
          </div>
        <div data-aos="slide-right" style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          
        }}>
          <div data-aos="slide-right" className="container-bbblue" style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: '20px'
          }}>
            <div data-aos="slide-right" className='content-wrapper' style={{
              flex: '1'
            }}>
              <h3>{t("ADHD is an Iceberg")}</h3>
          <p className='pr'>{t("What most people see above the surface looks high functioning: intelligence, creativity, quick thinking, big ideas, bursts of productivity, even success. It can look like someone who is capable, driven, and managing just fine. But beneath the waterline is the much larger mass that actually determines direction and stability. Under the surface live unfinished tasks, avoidance loops, mental overload, perfectionism, difficulty prioritizing, shame from past inconsistency, and a nervous system that becomes easily overstimulated. The visible distraction is only the tip. The real weight, and the real opportunity for change, is underneath.")}</p>
                        <p className='pr'>{t("As a Completion & Calm Strategist, I help individuals understand what’s below their iceberg, build brain-friendly systems that support focus, and use structured accountability to move from avoidance to steady follow-through with more clarity, confidence, and calm.")}</p>
                        <Button className="custom-btn" href="https://decentmed.org/coaching" target="_blank">{t("Book Coaching Session")}</Button>  {/* Added Bootstrap Button */}
            </div>
            <div data-aos="slide-right" className="video-wrapperr">
            <iframe
              width="100%"
              height="615"
          src="https://www.youtube.com/embed/n1aHgqpNZT0?si=YTjdM2JhRYXxrcUH"
              title="Patient Acquisition Engine Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{
                maxWidth: '500px',
                width: '100%',
                height: 'auto'
              }}    
            />
            </div>
          </div>
        </div>
        <div>
           <a href="https://christophersorganicbotanicals.com/product-category/kratom/">
                                                    <img className='gridimag' src={botanicals} alt='Ac' />
                                                  </a>
           <div data-aos="slide-right" className="container-blue">
           <Button className="custom-btn" href="https://www.decentmed.org/coaching" target="_blank">{t('Find Out How An AHDH Coach Can Help You')}</Button>
           <a href='https://calendly.com/ambernacolle/15-30min' alt="ADHD Iceberg">
            <img className='gridimag' src={adhd} alt='ADHD Iceberg' />
             </a>
             </div>
        </div>
    </div>
    </div>
    )
}
export default Adhdberg;
