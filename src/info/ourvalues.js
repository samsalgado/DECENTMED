import React from "react";
import '../App.css';
import './ourvalues.css';
import { useTranslation } from 'react-i18next';
function Values() {
    const { t } = useTranslation("common");
    
    return (
        <>
        <div className="container-blue values-section">
            <div className="values-grid">
                <div className="values-card">
                    <h3>{t('Education')}</h3>
                    <p className="edu">{t('Get access to holistic medicine information across 21 modalities from the providers who specialize in them.')}</p>
                </div> 
                <div className="values-card">
                    <h3>{t('Standardized Documentation')}</h3>
                    <p className="edu">{t("To ensure that the information cannot be taken down, information is posted on a decentralized network called Nostr.")}</p>
                </div>
                <div className="values-card"> 
                    <h3>{t('Decentralized Medicine Payout')}</h3>
                    <p className="edu">{t('We offer provider payouts from our Apothecary, Content Library and various Affiliate Programs like Promeed.com, Wish Garden Herbs and more.')}</p>
                </div>
                <div className="values-card">
                <h3>
            {t('Conversion Rate Optimization Agency')}
                </h3>
            <p className="edu">{t('DecentMed is a Conversion Rate Optimization Agency that deploys conversion rate optimization services like SEO, AEO and sales assistance (strategic networking, booking on your behalf or walking you through the close) to ensure that our providers obtain new business from our platform.')}</p>
            </div>
            </div>
            </div>
        </>
    );
}

export default Values;
