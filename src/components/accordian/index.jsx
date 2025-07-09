import { useState } from "react";
import data from "./data";
import "./style.css";

export default function Accordian() {
  const [selected, setSelected] = useState(null);
  const [enableMultiSelection, setEnableMultiSelection] = useState(false);
  const [multiple, setMultiple] = useState([]);

  const handleSingleSelection = (id) => {
    setSelected(id === selected ? null : id);
  };

  const handleMultipleSelection = (id) => {
    let cpyMultiple = [...multiple];
    const findIndxOfCurrentId = cpyMultiple.indexOf(id);

    if (findIndxOfCurrentId == -1) cpyMultiple.push(id);
    else cpyMultiple.splice(findIndxOfCurrentId, 1);

    setMultiple(cpyMultiple);
  };

  return (
    <div className="wrapper">
      <button onClick={() => setEnableMultiSelection(!enableMultiSelection)}>
        Multi Selections {enableMultiSelection ? "enable" : "not enable"}
      </button>
      <div className="accordian">
        {data && data.length > 0 ? (
          <div>
            {data.map((item, id) => (
              <div key={id} className="item">
                <div
                  onClick={
                    enableMultiSelection
                      ? () => handleMultipleSelection(id)
                      : () => handleSingleSelection(id)
                  }
                  className="title"
                >
                  <h3>{item.title}</h3>
                  {enableMultiSelection ? (
                    <span>{multiple.indexOf(id) !== -1 ? "_" : "+"}</span>
                  ) : (
                    <span>{selected === id ? "_" : "+"}</span>
                  )}
                </div>
                {enableMultiSelection
                  ? multiple.indexOf(id) !== -1 && (
                      <div className="content">{item.paragraph}</div>
                    )
                  : selected === id && (
                      <div className="content">{item.paragraph}</div>
                    )}
              </div>
            ))}
          </div>
        ) : (
          <div>data not found!</div>
        )}
      </div>
    </div>
  );
}
