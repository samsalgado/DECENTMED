import React from 'react';
import caseA from '../images copy/scb0.png';
import caseB from '../images copy/scb1.png';
import caseC from '../images copy/scb2.png';
import caseD from '../images copy/scb3.png';
import caseE from '../images copy/scb4.png';
import caseF from '../images copy/scb5.png';
import caseG from '../images copy/scb6.png';

import "../App.css";
const CaseStudy = ({ t }) => {
  const images = [
    caseA, caseB, caseC, caseD, caseE, caseF, caseG
  ];

  return (
    <div className="container">
      {images.map((image, index) => (
        <img key={index} className="gridimag" src={image} alt="pic" />
      ))}
    </div>
  );
};

export default CaseStudy;


  