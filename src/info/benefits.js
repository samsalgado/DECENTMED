import React from "react";
import '../App.css';
import esteem from '../images copy/esteem.webp';
import anxiety from '../images copy/anxiety.png';
import blocks from '../images copy/blocks.webp';
import ptsd from '../images copy/ptsd.png';
import r2 from "../images copy/Screenshot 2026-12-29 at 7.08.50 PM.png";
import fear from '../images copy/fear.png';
import { useTranslation } from "react-i18next";
import stress from '../images copy/stress.jpg';
import insomnia from '../images copy/insomnia.png';
function Benefits() {
    const { t } = useTranslation('common');
    return (
        <div className="container-blue">
            <div className="row justify-content-center">
            <h2 style={{ textAlign: 'center', margin: '20px 0' }}>{t("Benefits of Hypnotherapy")}</h2>
            <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3>{t("Increased Self Confidence")}</h3>
                    <img className='imgg' src={esteem} alt='' />
                    <p className="e">
                        {t("Studies show that close to 8/10 Americans have low self-esteem.")}
                    </p>
                </div>
                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3> {t("Decreased Anxiety")}</h3>
                    <img className='imgg' src={anxiety} alt='' />
                    <p className="e">
                     {t("The advent of smart phones and social media has increased anxiety among today's youth. Mix that with mass shootings and school shootings, anxiety levels are high in the United States.")}
                    </p>
                </div>

                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3>{t("Releasing & Transforming Trauma Responses")}</h3>
                    <img className='imgg' src={ptsd} alt='' />
                    <p className="e">
                    {t("Transform your pain and mental anguish into healing and wholeness.")}
                    </p>
                </div>
               <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3> {t("Dissolving & Transforming Subconscious Blocks")}</h3>
                    <img className='imgg' src={blocks} alt='' />
                    <p className="e">
                         {t("Dissolving subconscious blocks can lead to increased self-awareness and emotional well-being.")}
                    </p>
                </div>
                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3>{t("Stress Reduction")}</h3>
                    <img className='imgg' src={stress} alt='' />
                    <p className="e">
                        {t("High stress levels play a role in the development of diseases. It is not safe to have high cortisol levels in our sedentary lifestyles.")}
                    </p>
                </div>
                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3>{t("Overcoming Fears & Phobias")}</h3>
                    <img className='imgg' src={fear} alt='' />
                    <p className="e">
                        {t("Fears restrict us from new experiences, do not let yourself hold you back with fear.")}
                    </p>
                </div>
                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3>  {t("Improving Sleep")}</h3>
                    <img className='imgg' src={insomnia} alt='' />
                    <p className="e">
                          {t("According to the CDC, estimated 10-30% of the world struggle with insomnia.")}
                    </p>
                </div>
                                        <h2 style={{ textAlign: 'center', margin: '20px 0' }}>{t("Benefits of Dreamwork Hypnotherapy")}</h2>
                            <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                        <h2 style={{ textAlign: 'center', margin: '20px 0' }}>{t("Deeper Subconscious Access")}</h2>
                    <img className='imgg' src={esteem} alt='' />
                    <p className="e">
                        {t("Hypnosis bypasses everyday analytical defenses and internal editing, allowing you to explore the unfiltered emotional themes and symbols present in your dreams.")}
                    </p>
                </div>
                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3> {t("Reduced Nightmare Frequency and Distress")}</h3>
                    <img className='imgg' src={anxiety} alt='' />
                    <p className="e">
                     {t("Techniques like hypnotic imagery rehearsal allow you to safely re-enter and 'rescript' recurring nightmares while in a calm, relaxed state, significantly lowering their frequency and emotional impact.")}
                    </p>
                </div>

                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3>{t("Enhanced Dream Recall and Lucid Awareness")}</h3>
                    <img className='imgg' src={ptsd} alt='' />
                    <p className="e">
                    {t("Post-hypnotic suggestions can train your mind to remember vivid dream details upon waking or recognize when you are dreaming, supporting intentional dream incubation.")}
                    </p>
                </div>
               <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3> {t("Safe Trauma Processing")}</h3>
                    <img className='imgg' src={blocks} alt='' />
                    <p className="e">
                         {t("Working through dream metaphors under hypnosis provides a gentle, controlled buffer to process difficult emotions and past trauma without becoming overwhelmed.")}
                    </p>
                </div>
                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3>{t("Cognitive Reframing")}</h3>
                    <img className='imgg' src={stress} alt='' />
                    <p className="e">
                        {t("Dreams often reflect waking anxieties and rigid thought Patterns; exploring them in a hypnotic state helps identify and update limiting beliefs.")}
                    </p>
                </div>
                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3>{t("Accelerated Emotional Integration")}</h3>
                    <img className='imgg' src={fear} alt='' />
                    <p className="e">
                        {t("Rather than just analyzing a dream intellectually, hypnotic dreamwork lets you experience and resolve the underlying feelings directly, leading to faster personal breakthroughs.")}
                    </p>
                </div>
                                                       <h2 style={{ textAlign: 'center', margin: '20px 0' }}>{t("Benefits of Past Life Regression Hypnosis")}</h2>
                            <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                        <h3 style={{ textAlign: 'center', margin: '20px 0' }}>{t("Releasing Unexplained Fears and Blocks")}</h3>
                    <img className='imgg' src={esteem} alt='' />
                    <p className="e">
                        {t("Uncover and process the root causes of persistent phobias, anxieties, or emotional triggers that do not seem to have an obvious origin in your current life.")}
                    </p>
                </div>
                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3> {t("Understanding Relationship Dynamics")}</h3>
                    <img className='imgg' src={anxiety} alt='' />
                    <p className="e">
                     {t("Gain fresh clarity into recurring relationship patterns, intense attractions, or unexplained conflicts, helping you foster forgiveness, set healthier boundaries, and strengthen current bonds.")}
                    </p>
                </div>

                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3>{t("Breaking Repetitive Behavioral Cycles")}</h3>
                    <img className='imgg' src={ptsd} alt='' />
                    <p className="e">
                    {t("Identify and let go of deeply ingrained habits, limiting beliefs, or self-sabotaging patterns so you can make more conscious, empowering choices moving forward.")}
                    </p>
                </div>
               <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3> {t("Connecting with Life Purpose and Direction")}</h3>
                    <img className='imgg' src={blocks} alt='' />
                    <p className="e">
                         {t("Step back to view your life from a broader perspective, helping you clarify your core values, understand deeper patterns, recognize innate talents, and feel more aligned with your personal path.")}
                    </p>
                </div>
                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3>{t("Promoting Emotional Healing and Closure")}</h3>
                    <img className='imgg' src={stress} alt='' />
                    <p className="e">
                        {t("Revisit and reframe lingering feelings of grief, guilt, or unresolved emotional weight in a safe, deeply relaxed state, leaving you with a greater sense of peace and lightness.")}
                    </p>
                </div>
                <div className="col-12 col-sm-6 col-md-3 text-center mb-4">
                    <h3>{t("Deepening Self-Awareness and Inner Calm")}</h3>
                    <img className='imgg' src={fear} alt='' />
                    <p className="e">
                        {t("Guided past life regression offers a structured space for profound self-reflection, understanding, and reawakening interconnectedness with the greater world and timeline.")}
                    </p>
                </div>

                        <a href="https://www.google.com/search?q=rachel+elion+baird+google+reviews&oq=rachel+elion+baird+google+reviews&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIHCAEQIRigATIHCAIQIRigATIHCAMQIRigATIHCAQQIRigATIHCAUQIRigAdIBCDcxNjJqMGo3qAIAsAIA&sourceid=chrome&source=chrome.ob&ie=UTF-8#sv=CAESzQEKuQEStgEKd0FERGJXZVlzaUhjb1I3TDJYR2owY3ZaMlBZUUdZOEhUQnU5ZDBIWmtXUU9XUE9hQWt2NzVqVzRJUnVwRHVWeElPdFlKNEtaY21NQjJLMFkyaEFJbDJqM0lmekhLVmN5YzFYTGgwQV9RV2c2bUFqcUJBRzV4ZUVFEhdLRUUwYV9xQ0Y3Nmo1Tm9QaHEza3FRURoiQUhOMEU3SE5lSUZwY2k4YkJWbWFwekFmbWFHUjNWM1VhZxIEODA1MRoBMyoAMAA4AUAAGAAgkqzW7QxKAhAB"><img src={r2} className="gridimag" alt="Google Reviews" /></a>

            </div>
        </div>
    );
}

export default Benefits;


