function AnswerOption({ answer, onChange, selected }) {
  return (
    <div>
      <input
        type="radio"
        name="quiz-answer"
        value={answer}
        onChange={() => onChange(answer)}
        checked={answer === selected}
      />
      {answer}
    </div>
  );
}

export default AnswerOption;
