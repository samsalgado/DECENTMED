import React, {useEffect} from "react";
import '../App.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import esteem from '../images copy/pg.png';
import en from '../images copy/en.png';
import clarity from '../images copy/clarity.png';
import anxiety from '../images copy/motivation.png';
import blocks from '../images copy/chronic.png';
import smile from '../images copy/smile.png';
import ptsd from '../images copy/awareness.png';
import { useTranslation } from "react-i18next";
import aging from "../images copy/Screenshot 2026-12-30 at 8.33.21 AM.png";
function HealthCoaching() {
    const { t, i18n } = useTranslation('common');
    useEffect(() => {
              AOS.init({ duration: 1000, once: false }); // once:true means animation runs only once
            }, []);
    return (
        <div data-aos="slide-right" className="container-blue health-coaching" lang={i18n.language}>
            <div data-aos="slide-right" className="row justify-content-center">
            <h2 style={{ textAlign: 'center', margin: '20px 0' }}>{t("Benefits of Integrative Health Coaching")}</h2>
            <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3>{t("Personal Guidance")}</h3>
                    <img className='gridimage' src={esteem} alt='' />
                    <p className="e">
                        {t("personal")}
                    </p>
                </div>
                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3> {t("Motivation and Accountability")}</h3>
                    <img className='gridimage' src={anxiety} alt='' />
                    <p className="e">
                     {t("motivation")}
                    </p>
                </div>

                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3>{t("Improved Self Awareness")}</h3>
                    <img className='gridimage' src={ptsd} alt='' />
                    <p className="e">
                    {t("selfaware")}
                    </p>
                </div>
               <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3> {t("Support for Chronic Conditions")}</h3>
                    <img className='gridimage' src={blocks} alt='' />
                    <p className="e">
                         {t("chronic")}
                    </p>
                </div>
                 <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3> {t("tsbrazil")}</h3>
                    <img className='gridimage' src={clarity} alt='' />
                    <p className="e">
                         {t("ydr")}
                    </p>
                </div>
                 <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3> {t("michelle")}</h3>
                    <img className='gridimage' src={en} alt='' />
                    <p className="e">
                         {t("samantha")}
                    </p>
                </div>
                 <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3> {t("claudia")}</h3>
                    <img className='gridimage' src={smile} alt='' />
                    <p className="e">
                         {t("paris")}
                    </p>
                </div>
                 <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3> {t("nj")}</h3>
                    <img className='gridimage' src={aging} alt='' />
                    <p className="e">
                         {t("tsidaho")}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default HealthCoaching;


