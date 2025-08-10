import { useContext } from "react";
import { FeatureFlagsContext } from "./context";
import Accordian from "../accordian";
import LightDarkMode from "../light-dark-mode";
import RandomColor from "../random-color";
import TicTacToe from "../tic-tac-toe";
import TreeView from "../tree-view";
import menus from "../tree-view/data";
import TabTest from "../custom-tabs/tabs-test";
import ScrollIndicator from "../scroll-indicator";

export default function FeatureFlags() {
  const { loading, enabledFlags } = useContext(FeatureFlagsContext);
  const componentsToRender = [
    {
      key: "scrollIndicator",
      component: <ScrollIndicator />,
    },
    {
      key: "showLightAndDarkMode",
      component: <LightDarkMode />,
    },
    {
      key: "showTicTacToeBoard",
      component: <TicTacToe />,
    },
    {
      key: "showRandomColorGenerator",
      component: <RandomColor />,
    },
    {
      key: "showAccordian",
      component: <Accordian />,
    },
    {
      key: "showTreeView",
      component: <TreeView menus={menus} />,
    },
    {
      key: "showTabs",
      component: <TabTest />,
    },
  ];

  function checkEnabledFlags(getCurrentFlag) {
    return enabledFlags[getCurrentFlag];
  }
  if (loading) return <h2>Loading data...</h2>;
  return (
    <div>
      {componentsToRender.map((componentItem) => {
        return checkEnabledFlags(componentItem.key)
          ? componentItem.component
          : null;
      })}
    </div>
  );
}
