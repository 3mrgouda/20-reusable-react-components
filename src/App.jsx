import "./App.css";
import Accordian from "./components/accordian";
import Coursera from "./components/coursera";
import FeedbackForm from "./components/feedback-form";
import ImageSlider from "./components/image-slider";
import LightDarkMode from "./components/light-dark-mode";
import LoadMoreData from "./components/load-more-data";
import QRCodeGenerator from "./components/QR-generator";
import RandomColor from "./components/random-color";
import ScrollIndicator from "./components/scroll-indicator";
import StarRating from "./components/star-rating";
import TreeView from "./components/tree-view";
import menus from "./components/tree-view/data";
// console.log(document.body.offsetHeight, window.innerHeight , window.innerWidth);
function handleScrollIndicator() {
  document.body.offsetHeight;
}
function App() {
  return (
    <>
      <Accordian />
      <RandomColor />
      <ImageSlider
        url={"https://picsum.photos/v2/list"}
        page={"1"}
        limit={"10"}
      />
      <StarRating noOfStars={6} />
      <LoadMoreData />
      <TreeView menus={menus} />
      <Coursera />
      <FeedbackForm />
      <QRCodeGenerator />
      <LightDarkMode />
      <ScrollIndicator getUrl={"https://dummyjson.com/products?limit=100"} />
    </>
  );
}

export default App;
