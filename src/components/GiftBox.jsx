import { useState } from "react";
import Confetti from "react-confetti";

function GiftBox() {

  const [opened,setOpened] = useState(false);

  return (
    <div className="text-center py-10">

      {opened && <Confetti />}

      {!opened ? (

        <div
          onClick={()=>setOpened(true)} 
          className="text-9xl cursor-pointer"
        >
          🎁
        </div>

      ) : (

        <div className="bg-white p-6 rounded-3xl shadow-xl mx-5">

          <h2 className="text-4xl font-bold text-pink-500">
            🎂 Happy Birthday
          </h2>

          <h3 className="mt-4 text-3xl">
            Keerthan M 💙
          </h3>

        </div>

      )}

    </div>
  );
}

export default GiftBox;