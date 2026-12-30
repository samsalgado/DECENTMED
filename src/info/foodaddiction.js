import React from 'react';
import caseA from '../images copy/l0.png';
import caseB from '../images copy/hypno1.png';
import caseC from '../images copy/hypno2.png';
import caseD from '../images copy/hypno3.png';
import caseE from '../images copy/hypno4.png';
import caseF from '../images copy/hypno5.png';
import "../App.css";
const Foodstudies = ({ t }) => {
  const images = [
    caseA, caseB, caseC, caseD, caseE, caseF
  ];

  return (
    <div className="container">
      {images.map((image, index) => (
        <img key={index} className="gridimag" src={image} alt="pic" />
      ))}
    </div>
  );
};

export default Foodstudies;


  