import ActionBar from "./ActionBar/ActionBar";
import ChatSection from "./ChatSection/ChatSection";

const LeftApp = () => {
  return (
    <div className="w-[35%] flex bg-white border-r-2 border-[#dedede]">
      <ActionBar />
      <ChatSection />
    </div>
  );
};
export default LeftApp;
