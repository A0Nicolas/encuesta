const ChoiceOption = ({ questionId, option, onAnswer }) => {
  const inputId = `question-${questionId}-${option.value}`;

  return (
    <div className="choice">
      <input
        id={inputId}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
        onChange={() => onAnswer(questionId, option.value)}
      />
      <label htmlFor={inputId}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;
