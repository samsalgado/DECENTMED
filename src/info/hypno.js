import React, {useState, useEffect} from "react";
import './acu.css'; 
import './Info.css';
import { Button,  Modal } from'react-bootstrap';
import Benefits from "./benefits";
import { useTranslation } from "react-i18next";
import Collapsible from 'react-collapsible';
import dp from "../images copy/dp.png";
import AOS from 'aos';
import r3 from "../images copy/r3.png";
import r2 from "../images copy/r2.png";
import r0 from "../images copy/r0.png";
import r4 from "../images copy/r4.png";
import botanicals from "../images copy/botanicals.png";
import ss from "../images copy/ss.png";
import 'aos/dist/aos.css';
import framework from "../images copy/Screenshot 2026-03-21 at 7.56.50 AM.png";
import ssreview from "../images copy/Screenshot 2026-03-21 at 7.55.32 AM.png";
import greenreview from "../images copy/greenreview.png";
import ReactDOM from 'react-dom';
import Hypnostudies from "./hypnostudy";
import Foodstudies from "./foodaddiction";

const HYPNO = () => {
const {t} = useTranslation('common');
   useEffect(() => {
      AOS.init({ duration: 1000, once: false }); // once:true means animation runs only once
    }, []);
  const [showModal, setShowModal] = useState(false);
    return (
      <div className='container mobile-optimized'>
         <div data-aos="slide-right" className="container-blue">
              <h1 className='logotitle' data-aos="slide-left">
          {t('Hypnotherapy')}</h1>
  </div>
            <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '20px 0'
      }} data-aos="slide-right">
         <div className="container-bbblue" style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '20px'
      }} data-aos="slide-right">
        <div className='content-wrapper' style={{
          flex: '1'
        }} data-aos="slide-right">
          <h1>{t("What is Hypnotherapy?")}</h1>
          <p className='pr'>{t("Hypnotherapy is a therapeutic technique that uses guided hypnosis to help individuals achieve a relaxed, focused state of mind, increasing their suggestibility and enabling them to address various issues. Hypnotherapy helps to break subconscious blocks that arise throughout people's lives. Utilize hypnotherapy to empower yourself and become your optimal YOU.")}</p>
          <h2 style={{textAlign:"center"}}>{t("Shea Shulman Therapy: Hypnotherapy for Trauma")}</h2>
          <p className='pr'>-{t("Clients are not required to re-live painful or traumatic experiences.")}</p>
          <p className='pr'>-{t("My hypnotherapy methodology creates fast, noticeable change beginning in the very first session.")}</p>
          <p className="pr">-{t("By working directly with the subconscious mind, I help clients eplace trauma, fear, doubt, grief, guilt, shame, stress, and anxiety with strength, certainty, emotional freedom, and the ability to move forward with confidence and happiness.")}</p>
          <p className="pr">-{t("Therapy is healing, restorative, empowering and life-changing")}</p>
          <h2 style={{textAlign:"center"}}>{t("Sports Hypnotherapy")}</h2>
          <p className="pr">{t("Sports Performance Coaching with Donald Pelles, Ph.D., is designed for athletes who want to perform at their highest level, consistently and under pressure. This work focuses on the mental side of performance, where outcomes are often decided.")}</p>
          <p className="pr">{t("Using targeted hypnotherapy and his Empowered Self Framework, Donald helps athletes deliberately access “the zone”, that state of simultaneous focus and relaxation where movement becomes fluid, timing sharpens, and execution feels natural. Through mental rehearsal, state control, and precise internal alignment, athletes strengthen mental toughness, refine technique, and perform with greater ease and consistency.")}</p>
          <p className="pr">{t("Limiting patterns such as hesitation, overthinking, or performance anxiety are resolved at their unconscious source, allowing training to translate more fully into competition. The result is a stronger, more reliable mental game, greater confidence, and the ability to perform with clarity, intensity, and control when it matters most.")}</p>
          <h2 style={{textAlign:"center"}}>{t("Dreamwork Hypnotherapy")}</h2>
          <p className="pr">{t("Ever wake up from a vivid dream and think, 'What on earth was that about?' Your dreams are more than random images—they are a direct line to your subconscious mind, filled with symbols, unresolved emotions, and untapped wisdom.")}</p>
          <p className="pr">{t("Hypnotic dreamwork gently bridges the veil between your waking mind and the dream realm, allowing you to step back into meaningful dreams in a state of peaceful trance. Using gentle hypnosis, we can safely revisit those lingering, confusing, significant or recurring dreams while you are awake, calm, and completely comfortable. Forget one-size-fits-all dream dictionaries; this is all about discovering what your dreams mean to you.")}</p>
          <p className="pr">{t("Think of a session like hitting pause on a movie so we can explore the scene together. In a deeply relaxed state, you stay fully in control as we chat with dream characters, change the ending of a stressful nightmare, explore significant interactions and symbols, or set intentions for more peaceful sleep. Whether you're tired of restless nights or just curious about what your subconscious is up to, hypnotic dreamwork is a supportive, eye-opening way to bring more clarity and ease into your everyday life.")}</p>
          <h2 style={{textAlign:"center"}}>{t("Past Life Regression Hypnosis")}</h2>
          <p className="pr">{t("Have you ever felt an instant, unexplainable connection to a place, a person, or a recurring pattern in your life that just doesn't seem to make sense? Past life regression is a relaxed, guided hypnosis session that helps you tap into your subconscious mind to explore those deeper stories.")}</p>
          <p className="pr">{t("Past life regression is a guided journey into the deeper wisdom of your soul. Through gentle relaxation and meditative hypnosis, we access the timeless memories and experiences held within your subconscious and energetic field. This practice allows you to explore previous incarnations, understand karmic ties, ancestral imprints and the deeper spiritual purpose behind the challenges or connections you are experiencing in this lifetime.")}</p>
                    <h2 style={{textAlign:"center"}}>{t("Somatic Hypnotherapy")}</h2>
          <p className="pr">{t("Somatic Hypnotherapy identifies and discharges unresolved physical and emotional responses at their bodily source. By communicating directly with the body through specific techniques, we tap into and release blocks at the cellular memory level. This aids in recovery from longterm illness and the body’s pain and emotional responses to illness, injury, stress and anxiety. Further somatic techniques include body-talk sourcing and the meridian system of the body to instruct the body to clear blockages, and restore a state of balance.")}</p>
          <p className="pr">{t("When we are injured or ill, our body initially often shuts down some of the function of the affected areas as part of homeostasis. The nervous system can also become overwhelmed and continue pain signal looping, or disconnection from areas that need repair. Somatic Hypnotherapy works directly with the body-mind connection to locate these areas and instruct the body to clear them, working together from the subconscious mind in a relaxed safe way to aid physical, emotional, and mental systemic restoration.")}</p>
          <Button className="custom-btn" href="https://decentmed.org/hypnopract" target="_blank">{t("Book Hypnotherapy Session")}</Button>  {/* Added Bootstrap Button */}
        </div>
        <div className="vertical-video" style={{ maxWidth: '400px' }}>
          <iframe
            src="https://www.youtube.com/embed/65_dl3YowUI?si=Z7_t_F15anEquKTu"
            allowFullScreen
            title="Rumble video player"
          />
        </div>
        </div>
      </div>
      
            <Button className="custom-btn" href="https://www.decentmed.org/hypnopract" target="_blank">{t('Find Out How Hypnotherapy Can Help You')}</Button>
      <br></br>
       <a href="https://christophersorganicbotanicals.com/product-category/kratom/">
                <img className='gridimag' src={botanicals} alt='Ac' />
              </a>
            {showModal && ReactDOM.createPortal(    
          <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered className="transcriptt-modal">
        <Modal.Header closeButton>
          <Modal.Title >{t("Transcript")}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>{t("txt")}</p>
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
      
    <div data-aos="slide-right" className="container-blue">
            <Collapsible trigger={<h3 className="collapsible-trigger">{t('Hypnosis Silver Springs')}</h3>}>
  <div className="row">
     <iframe
              src="https://www.youtube.com/embed/CRZ0D2aHS-M?si=0xsw8lITDuZtcQwu"
              title='Hypnotherapy for the Zone'
              allow="autoplay"
              width="900"
              height="506"
              allowFullScreen
            />
            
    <div className="col-12 col-md-6 mb-3">
      <a href="tel:+13016189801">
        <img src={ssreview} className="gridimage" alt="Hypnosis Silver Spring" />
      </a>
    </div>
        <div className="col-12 col-md-6 mb-3">
     <a href="https://calendly.com/donald-pelles/hypnotherapy-consultation?month=2025-06">
        <img src={framework} className="gridimage" alt="Hypnosis Silver Spring" />
      </a>
      </div>
  </div>
  <a href="https://www.hypnosissilverspring.com/online-hypnotherapy-sessions/" alt="Hypnosis Silver Spring">
     <img className='gridimage' src={dp} alt='SHEA SHULMAN THERAPY' />
    </a>
</Collapsible>
  <Collapsible trigger={<h3 className="collapsible-trigger">{t('Green Hypnotherapy')}</h3>}>
  <div className="row">
     <iframe
              src="https://www.youtube.com/embed/Bab0AX_GRQw?si=_9GuTnJVa3PtVXal"
              title='Green Hypnotherapy'
              allow="autoplay"
              width="900"
              height="506"
              allowFullScreen
            />
    <div className="col-12 col-md-6 mb-3">
      <a href="tel:+18134856761">
        <img src={greenreview} alt="Green Hypnotherapy Review" style={{
          width: '100%',
          maxWidth: '550px',
          height: 'auto',
          objectFit:'fill'
        }} />
      </a>
    </div>
  </div>
</Collapsible>
   <Collapsible trigger={<h3 className="collapsible-trigger">{t('Shea Shulman Therapy')}</h3>}>
  <div className="row">
     <iframe
              src="https://www.youtube.com/embed/DHsu659Guf0?si=wxdFEzmppJc6QqyJ"
              title='Hypnotherapy for Trauma'
              allow="autoplay"
              width="900"
              height="506"
              allowFullScreen
            />
              <iframe
              src="https://www.youtube.com/embed/NHyLltg_8_U?si=brtFn2UwCzmUDyGE"
              title='Hypnotherapy for Trauma'
              allow="autoplay"
              width="900"
              height="506"
              allowFullScreen
            />
    <div className="col-12 col-md-6 mb-3">
      <a href="tel:+19415879198">
        <img src={ssreview} className="gridimage" alt="Shea Shulman Therapy Review" />
      </a>
      
    </div>
    
  </div>
     <img className='gridimage' src={ss} alt='SHEA SHULMAN THERAPY' />
</Collapsible>
   <Collapsible trigger={<h3 className="collapsible-trigger">{t('Luminous Mind Hypnotherapy')}</h3>}>
  <div className="row">
            <img src={r0} className="gridimage" alt="Hypnosis Silver Spring" />
     <iframe
              src="https://www.youtube.com/embed/Mv08ls3HCDg?si=2ryTV0UrZEq0hE2D"
              title='What is Hypnotherapy'
              allow="autoplay"
              width="900"
              height="506"
              allowFullScreen
            />  
                        <a href="https://www.google.com/search?q=rachel+elion+baird+google+reviews&oq=rachel+elion+baird+google+reviews&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIHCAEQIRigATIHCAIQIRigATIHCAMQIRigATIHCAQQIRigATIHCAUQIRigAdIBCDcxNjJqMGo3qAIAsAIA&sourceid=chrome&source=chrome.ob&ie=UTF-8#sv=CAESzQEKuQEStgEKd0FERGJXZVlzaUhjb1I3TDJYR2owY3ZaMlBZUUdZOEhUQnU5ZDBIWmtXUU9XUE9hQWt2NzVqVzRJUnVwRHVWeElPdFlKNEtaY21NQjJLMFkyaEFJbDJqM0lmekhLVmN5YzFYTGgwQV9RV2c2bUFqcUJBRzV4ZUVFEhdLRUUwYV9xQ0Y3Nmo1Tm9QaHEza3FRURoiQUhOMEU3SE5lSUZwY2k4YkJWbWFwekFmbWFHUjNWM1VhZxIEODA1MRoBMyoAMAA4AUAAGAAgkqzW7QxKAhAB"><img src={r2} className="gridimag" alt="Google Reviews" /></a>
                        <a href="https://www.google.com/search?q=rachel+elion+baird+google+reviews&oq=rachel+elion+baird+google+reviews&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIHCAEQIRigATIHCAIQIRigATIHCAMQIRigATIHCAQQIRigATIHCAUQIRigAdIBCDcxNjJqMGo3qAIAsAIA&sourceid=chrome&source=chrome.ob&ie=UTF-8#sv=CAESzQEKuQEStgEKd0FERGJXZVlzaUhjb1I3TDJYR2owY3ZaMlBZUUdZOEhUQnU5ZDBIWmtXUU9XUE9hQWt2NzVqVzRJUnVwRHVWeElPdFlKNEtaY21NQjJLMFkyaEFJbDJqM0lmekhLVmN5YzFYTGgwQV9RV2c2bUFqcUJBRzV4ZUVFEhdLRUUwYV9xQ0Y3Nmo1Tm9QaHEza3FRURoiQUhOMEU3SE5lSUZwY2k4YkJWbWFwekFmbWFHUjNWM1VhZxIEODA1MRoBMyoAMAA4AUAAGAAgkqzW7QxKAhAB"><img src={r3} className="gridimag" alt="Google Reviews" /></a>
                        <a href="https://www.google.com/search?q=rachel+elion+baird+google+reviews&oq=rachel+elion+baird+google+reviews&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIHCAEQIRigATIHCAIQIRigATIHCAMQIRigATIHCAQQIRigATIHCAUQIRigAdIBCDcxNjJqMGo3qAIAsAIA&sourceid=chrome&source=chrome.ob&ie=UTF-8#sv=CAESzQEKuQEStgEKd0FERGJXZVlzaUhjb1I3TDJYR2owY3ZaMlBZUUdZOEhUQnU5ZDBIWmtXUU9XUE9hQWt2NzVqVzRJUnVwRHVWeElPdFlKNEtaY21NQjJLMFkyaEFJbDJqM0lmekhLVmN5YzFYTGgwQV9RV2c2bUFqcUJBRzV4ZUVFEhdLRUUwYV9xQ0Y3Nmo1Tm9QaHEza3FRURoiQUhOMEU3SE5lSUZwY2k4YkJWbWFwekFmbWFHUjNWM1VhZxIEODA1MRoBMyoAMAA4AUAAGAAgkqzW7QxKAhAB"><img src={r4} className="gridimag" alt="Google Reviews" /></a>

  </div>
  
<Button className="custom-btn" href="tel:+18029899992">{t("Book Hypnotherapy Session")}: (802) 989-9992</Button>
</Collapsible>
        <br></br>
        <div className="row justify-content-center">
        <h2 style={{textAlign:"center"}}>{t("Executive Performance Coaching")}</h2>
        
        <p className="per">{t("Executive Performance Coaching with Donald Pelles, Ph.D., is designed for leaders, entrepreneurs, and high-level professionals who expect to perform at their best when it matters most. This work goes beyond strategy and skill-building, focusing instead on the internal conditions that drive consistent, high-level execution.")}</p>
        <p className="per">{t("Through his Empowered Self Framework, Donald helps clients access a state of calm focus, clarity, and precision, the kind of state where decision-making sharpens, communication lands cleanly, and performance becomes reliable under pressure. Internal interference such as hesitation, overthinking, or loss of focus is resolved at its source, allowing for a more natural, effective way of operating.")}</p>
        <p className="per">{t("The result is not just improved performance, but a quieter mind, stronger presence, and the ability to meet high-stakes moments with confidence and control.")}</p>
        </div>
        <Benefits />
        <br></br> 
   <Collapsible trigger={<h3 className="collapsible-trigger">{t('Hypnotherapy Case Study')}</h3>}>
        <Hypnostudies />
        <Button className="custom-btn" href="https://themerlingroupworld.com/hypnopract" target="_blank">{t("Book Hypnotherapy Session")}</Button>  {/* Added Bootstrap Button */}
        </Collapsible>
         <Collapsible trigger={<h3 className="collapsible-trigger">{t('Hypnotherapy Food Addiction Case Study')}</h3>}>
        <Foodstudies />
<Button className="custom-btn" href="tel:+18029899992">{t("Book Hypnotherapy Session")}: (802) 989-9992</Button>
        </Collapsible>
        </div>
        </div>
    )
}
export default HYPNO;
