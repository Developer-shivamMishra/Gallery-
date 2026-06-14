import React from "react";

const PrevAndNext = ({ index, setIndex }) => {
  return (
    <div className="  btn flex justify-center items-center  gap-3   ">
      <button
      style={{opacity: index == 1 ? 0.5 : 1} }
        onClick={() => {
          setIndex(index - 1);
        }}
        className=" border-2  rounded-sm  "
      >
        Prev
      </button>
      <h1 className="text-[20px] ">  Page {index}</h1>
      <button
        onClick={() => {
          setIndex(index + 1);
        }}
        className=" border-2 rounded-sm"
      >
        Next
      </button>
    </div>
  );
};

export default PrevAndNext;
