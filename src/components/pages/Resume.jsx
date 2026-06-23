import React from 'react';
import resumePdf from '../assets/images/Brendan_Morrissey_Resume.pdf';
import resumePreview from '../assets/images/Brendan_Morrissey_Resume.png';
import '../assets/styles/style.css';

export default function Resume() {
  return (
    <div className="resume-container">
      <div className="resume-actions">
        <a href={resumePdf} target="_blank" rel="noopener noreferrer">
          Open resume in a new tab
        </a>
        <a href={resumePdf} download>
          Download PDF
        </a>
      </div>

      <div className="resume-pages" aria-label="Brendan Morrissey resume">
        <img className="resume-page" src={resumePreview} alt="Brendan Morrissey resume" />
      </div>
    </div>
  );
}
