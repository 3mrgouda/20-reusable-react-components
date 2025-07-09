import { useState } from "react";

const Coursera = () => {
  const [inputValue, setInputValue] = useState("");
  const [dataList, setDataList] = useState([]);

  const addEvent = () => {
    inputValue.length > 0 ? setDataList([...dataList, inputValue]) : null;
    setInputValue("");
  };

  const removeEvent = (id) => {
    const newDataList = [...dataList];
    newDataList.splice(id, 1);
    setDataList(newDataList);
  };

  return (
    <div>
      <input type="text" onChange={(e) => setInputValue(e.target.value)} />
      <button type="button" onClick={() => addEvent()}>
        Add
      </button>
      <ul>
        {dataList.length > 0
          ? dataList.map((item, id) => (
              <li key={id}>
                {item}
                <button onClick={() => removeEvent(id)}>Remove</button>
              </li>
            ))
          : null}
      </ul>
    </div>
  );
};
export default Coursera;
