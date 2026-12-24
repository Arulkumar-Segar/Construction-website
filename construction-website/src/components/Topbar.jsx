import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <span>
          <FaMapMarkerAlt /> 123 Construction Street, New York
        </span>

        <span>
          <FaEnvelope /> info@construction.com
        </span>
      </div>

      <div className="topbar-right">
        <span>
          <FaPhoneAlt /> +1 234 567 890
        </span>
      </div>
    </div>
  );
}

export default TopBar;