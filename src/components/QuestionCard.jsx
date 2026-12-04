import { useId } from "react";

const formatProgress = (number, total) => `Pregunta ${number} de ${total}`;

const QuestionCard = ({ question, number, total, children }) => {
  const progressId = useId();

  return (
    <fieldset className="question-card" aria-describedby={progressId}>
      <legend>
        {question.text}
        {question.required && <span className="required"> (obligatoria)</span>}
      </legend>
      <p id={progressId} className="progress">
        {formatProgress(number, total)}
      </p>
      {children}
    </fieldset>
  );
};

export default QuestionCard;
