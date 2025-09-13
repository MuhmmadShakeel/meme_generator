import React, { useRef, useState } from "react";
import Draggable from "react-draggable";

function Text() {
  const nodeRef = useRef(null);
  const [editmode, setEditmode] = useState(false);
  const [val, setVal] = useState("Double click to edit");

  return (
    <Draggable nodeRef={nodeRef}>
      <div ref={nodeRef} onDoubleClick={() => setEditmode(true)}>
        {editmode ? (
          <input
            type="text"
            value={val}
            autoFocus
            onChange={(e) => setVal(e.target.value)}
            onBlur={() => setEditmode(false)} 
            className="px-2 py-1 rounded border border-gray-400"
          />
        ) : (
          <h1 className="text-xl font-bold text-white bg-black px-2 py-1 rounded cursor-pointer">
            {val}
          </h1>
        )}
      </div>
    </Draggable>
  );
}

export default Text;
