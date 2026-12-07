import React from 'react';
import './Info.css';
import Speakers from './summitspeakers';
import { useTranslation } from 'react-i18next';
import summit from "../images copy/womenshealthsummitt.png";
import sumit from "../images copy/maxresdefault.jpg";
//import tsnme from "../images copy/SUMMITT.png";
import sumit1 from "../images copy/ptsdsummit.png";
import stressmanagement from "../images copy/stressmanagement.png";
import mindset from "../images copy/maxresdefault (1).jpg";
import tsnmee from "../images copy/diabesity (2).png";
import SummitInfo from './infosummit';
import energy from "../images copy/energysummit.png";
import azts from "../images copy/Screenshot 2026-12-07 at 10.09.00 AM.png";
import { Button } from 'react-bootstrap';
import SummitForm from './SummitForm';
import "../App.css";
const InfoSummit = () => {
const { t } = useTranslation("common");
  return (
    <div className='container'>
      <div className="container-blue">
      <a href='https://telehealth.decentmed.org/signup'>
        <h1>{t('Watch Full Summits on More Active')}</h1>
      </a>
      </div>
      <div className='theecontainer'>
          <div className="container-blue">
            <div>
              <div>
            <img className='gridimag' src={azts} alt='DecentMed Summit' />
            </div>
            <div>
            <h1>{t('Sign Up')}</h1>
  <div
  style={{
    position: "relative",
    paddingBottom: "56.25%",
    height: 0,
    overflow: "hidden",
    width: "100%"
  }}
>
  <iframe
    src="https://www.youtube.com/embed/W0Iyaw8x5RY"
    title="Scheduled YouTube Livestream"
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      border: 0
    }}
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
  />
</div>
            <SummitForm />
            <br />
            <a href='https://telehealth.decentmed.org/signup'>
            <h1>{t('Watch Full Summits on More Active')}</h1>
            </a>
            <h2>{t('Previous Summits')}</h2>
          </div>
          <iframe width="560" height="315" src="https://www.youtube.com/embed/iNvwz2_FGSg?si=GPjYbA2nrKt6X4dl" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
           <div>
          <a href='https://telehealth.decentmed.org/signup'>
          <img className='gridimag' src={mindset} alt='DecentMed Summit' />
          </a>
          </div>
          <div>
          <a href='https://telehealth.decentmed.org/signup'>
          <img className='gridimag' src={sumit} alt='DecentMed Summit' />
          </a>
          </div>
            <div>
          <a href='https://telehealth.decentmed.org/signup'>
          <img className='gridimag' src={sumit1} alt='DecentMed Summit' />
          </a>
          </div>
        </div>
            <div>
          <a href='https://telehealth.decentmed.org/signup'>
            <img className='gridimag' src={summit} alt='DecentMed Summit' />
          </a>
          </div>
            <div>
          <a href='https://telehealth.decentmed.org/signup'>
            <img className='gridimag' src={tsnmee} alt='DecentMed Summit' />
          </a>
          </div>
           <div>
          <a href='https://telehealth.decentmed.org/signup'>
            <img className='gridimag' src={stressmanagement} alt='DecentMed Summit' />
          </a>
          </div>
           <div>
          <a href='https://telehealth.decentmed.org/signup'>
            <img className='gridimag' src={energy} alt='DecentMed Summit' />
          </a>
          </div>
        <Button className="custom-btn" href="https://telehealth.decentmed.org/signup" target="_blank">{t("Buy Summit")}</Button>  {/* Added Bootstrap Button */}
      </div>
       <div className="container-blue">
      <SummitInfo />
        <h2>{t('Previous Speakers')}</h2>
      <Speakers />
      </div>
      </div>
    </div>
  );
};

export default InfoSummit;
