import "./App.css";
import Accordian from "./components/accordian";
import Coursera from "./components/coursera";
import ModalTest from "./components/custom-modal-popup/modal-test";
import TabsTest from "./components/custom-tabs/tabs-test";
import FeatureFlags from "./components/feature-flag";
import FeatureFlagsGlobalState from "./components/feature-flag/context";
import FeedbackForm from "./components/feedback-form";
import GithubProfilFinder from "./components/github-profile-finder";
import ImageSlider from "./components/image-slider";
import LightDarkMode from "./components/light-dark-mode";
import LoadMoreData from "./components/load-more-data";
import QRCodeGenerator from "./components/QR-generator";
import RandomColor from "./components/random-color";
import ScrollIndicator from "./components/scroll-indicator";
import ScrollToTopAndBottom from "./components/scroll-to-top-bottom";
import ScrollToSection from "./components/scroll-to-top-bottom/scroll-to-section";
import SearchAutoCompleteApi from "./components/search-auto-complete-api";
import StarRating from "./components/star-rating";
import TicTacToe from "./components/tic-tac-toe";
import TreeView from "./components/tree-view";
import menus from "./components/tree-view/data";
import UseFetchHookTest from "./components/use-fetch/test";
import UseOnclickOutsideTest from "./components/use-outside-onclick/tes";
import UseWindowResizeTest from "./components/use-window-resize/test";

function App() {
  return (
    <>
      {/* <Accordian />
      <RandomColor />
      <ImageSlider
        url={"https://picsum.photos/v2/list"}
        page={"1"}
        limit={"10"}
      /> */}
      
      {/* <StarRating noOfStars={6} />
      <LoadMoreData />
      <TreeView menus={menus} />
      <Coursera />
      <FeedbackForm />
      <QRCodeGenerator />
      <LightDarkMode />
      <ScrollIndicator getUrl={"https://dummyjson.com/products?limit=100"} />
      <TabsTest />
      <ModalTest />
      <GithubProfilFinder />
      <SearchAutoCompleteApi />
      <TicTacToe /> */}

      {/* <FeatureFlagsGlobalState>
        <FeatureFlags/>
      </FeatureFlagsGlobalState> */}

      {/* <UseFetchHookTest />
      <UseOnclickOutsideTest />
      <UseWindowResizeTest />
      <ScrollToTopAndBottom />
      <ScrollToSection /> */}
    </>
  );
}

export default App;
