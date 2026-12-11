import { useState } from "react";
const massage = ["step-1", "step-2", "step-3"];
const Stepapp = function () {
  let [step, setStep] = useState(1);
  function next() {
    if (step < 3) setStep(step + 1);
  }
  function perviuse() {
    if (step > 1) setStep(step - 1);
  }
  return (
    <div className="w-240 p-4 rounded-2xl bg-white/30">
      <div className="flex items-center gap-6">
        <button className={step == 1 ? "active" : "btn"}>1</button>
        <button className={step == 2 ? "active" : "btn"}>2</button>
        <button className={step == 3 ? "active" : "btn"}>3</button>
      </div>
      <div>
        <h1>{massage[step - 1]}</h1>
      </div>
      <div className="flex w-full justify-between">
        <button
          onClick={() => perviuse()}
          className="px-6 py-4 bg-blue color-white"
        >
          perviuse
        </button>
        <button
          onClick={() => next()}
          className="px-6 py-4 bg-blue color-white"
        >
          next
        </button>
      </div>
    </div>
  );
};

export default Stepapp;
