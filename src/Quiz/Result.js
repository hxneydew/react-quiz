function Result({ score, total, resetQuiz }) {
  return (
    <div>
      <h3>
        Final Score: {score} / {total}
      </h3>
      <button onClick={resetQuiz}>Play Again</button>
    </div>
  );
}

export default Result;
