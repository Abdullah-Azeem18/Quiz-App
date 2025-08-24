import { useState } from "react";
export const Options = ({ correctAnswer, incorrectAnswer, onAnswer }) => {
const allOptions = [...incorrectAnswer, correctAnswer];
const [selected, setSelected] = useState("");
const handleOptionClick = (option) => {
    setSelected(option)
onAnswer(option);
};
return (
<div className="options">
{allOptions.map((option, index) => (
    <div
     key={index}
          className={`option-box ${selected === option ? "selected" : ""}`}
          onClick={() => handleOptionClick(option)}
          >
{option}
    </div>

// return (
// <div key={index}>
// <input
// type="radio"
// name="option"
// value={option}
// onClick={() => handleOption(option)}
// />
// <label>{option}</label>
// </div>
// );
))}
</div>
);
};