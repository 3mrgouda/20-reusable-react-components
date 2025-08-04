import { useEffect, useState } from "react";
import "./scroll.css";

export default function ScrollIndicator({ getUrl }) {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  function handleScrollPrecentage() {
    const howMuchScrolled =
      document.body.scrollTop || document.documentElement.scrollTop; // 0 || currently scroll value
    const height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight; // all web height - current height that user can see

    setScrollPercentage((howMuchScrolled / height) * 100);
  }

  useEffect(() => {
    window.addEventListener("scroll", handleScrollPrecentage);
  });

  return (
    <div style={{ position: "relative" }}>
      <div className="top-container">
        <div className="scroll-progress-tracking-container">
          <div
            className="current-progress-bar"
            style={{ width: `${scrollPercentage}%` }}
          ></div>
        </div>
        <h2>Custom Scroll Indicator</h2>
      </div>
    </div>
  );
}
