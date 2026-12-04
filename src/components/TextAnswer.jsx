import { useId } from "react";

const TextAnswer = ({ questionId, value, onAnswer }) => {
  const textareaId = useId();

  return (
    <div className="field">
      <label htmlFor={textareaId}>Tu respuesta</label>
      <textarea
        id={textareaId}
        name={`question-${questionId}`}
        rows={4}
        value={value}
        onChange={(event) => onAnswer(questionId, event.target.value)}
      />
    </div>
  );
};

export default TextAnswer;
