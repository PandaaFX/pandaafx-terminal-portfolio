import React from "react";

const EasterEggPopup = () => {
  return (
    <div className="easter-egg-popup">
      <div className="easter-egg-content">
        <h2>BIOS Setup Access Denied</h2>
        <p>
          Nice try! This terminal system's BIOS is protected and can only be
          accessed by authorized personnel.
        </p>
        <p>
          This is actually an Easter egg. Congratulations on finding it! The
          terminal will continue booting as normal.
        </p>
        <div className="easter-egg-signature">- PandaaFX</div>
      </div>
    </div>
  );
};

export default EasterEggPopup;
