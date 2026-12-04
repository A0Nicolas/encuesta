const TextAnswer = ({ questionId, onAnswer }) => {
  const textareaId = `question-${questionId}-answer`;

  return (
    <div className="field">
      <label htmlFor={textareaId}>Tu respuesta</label>
      <textarea
        id={textareaId}
        name={`question-${questionId}`}
        rows={4}
        onChange={(event) => onAnswer(questionId, event.target.value)}
      />
    </div>
  );
};

export default TextAnswer;
