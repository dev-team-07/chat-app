import LeftApp from "./Components/LeftComponents/LeftApp";
import Demo from "./Components/RightComponents/DemoSpacing";

const App = () => {
  return <div className="divider flex">
    <LeftApp/>
    <Demo/>
  </div>
}
export default App;