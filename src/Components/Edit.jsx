import { createRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Text from "./Text";
import { exportComponentAsJPEG } from "react-component-export-image";

function Edit() {
  const [params] = useSearchParams();
  const [count, setCount] = useState(0);
  const memeref = createRef();
  const AddText = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <div ref={memeref}>
        <img
          src={params.get("url")}
          alt="meme"
          className="w-2xl h-96"
        />
        {Array(count)
          .fill(0)
          .map((e, i) => (
            <Text key={i} />
          ))}
      </div>

      <button
        onClick={AddText}
        className="w-30 h-8 bg-blue-600 text-white rounded-full mt-2 ml-1 cursor-pointer hover:scale-105"
      >
        Add Text
      </button>

      <button
        onClick={() => exportComponentAsJPEG(memeref)}
        className="w-30 h-8 bg-blue-600 text-white rounded-full mt-2 ml-1 cursor-pointer hover:scale-105"
      >
        Save
      </button>
    </div>
  );
}

export default Edit;
