import Tabs from "./tabs";

export default function TabsTest() {
  function RandomContent() {
    return <h2>random content</h2>;
  }
  const tabs = [
    { label: "Tab1", content: <div>Tab 1 data</div> },
    { label: "Tab2", content: <div>Tab 2 data</div> },
    { label: "Tab3", content: <RandomContent /> },
  ];

  function handleChange(currentTabIndex) {
    console.log(currentTabIndex);
  }
  return <Tabs tabsContent={tabs} onChange={handleChange} />;
}
