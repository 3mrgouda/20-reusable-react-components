import { useState } from "react";
import QRCode from "react-qr-code";
import "./styles.css";

export default function QRCodeGenerator() {
  const [inputValue, setInputValue] = useState("");
  const [QRValue, setQRValue] = useState("");

  function handleGenerateQR() {
    setQRValue(inputValue);
    setInputValue("");
  }
  return (
    <div className="qr-container">
      <h2>QR Code Generator</h2>
      <div>
        <input
          onChange={(e) => setInputValue(e.target.value)}
          type="text"
          name="input-value"
          value={inputValue}
        />
        <button
          disabled={inputValue && inputValue.length != "" ? false : true}
          onClick={handleGenerateQR}
        >
          Generate
        </button>
      </div>
      <QRCode id="qr-value" value={QRValue} size={400} />
    </div>
  );
}
