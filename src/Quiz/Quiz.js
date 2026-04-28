import { useState } from "react";
import Question from "./Question";
import AnswerList from "./AnswerList";
import FooterButton from "./FooterButton";
import Answer from "./Answer";
import Result from "./Result";

function Quiz() {
  const questions = [
    {
      question: "What is the first color of the rainbow?",
      answers: ["Green", "Blue", "Red", "Orange"],
      correct: "Red",
    },
    {
      question: "Which of these animal has wings?",
      answers: ["Cat", "Panda", "Zebra", "Parakeet"],
      correct: "Parakeet",
    },
    {
      question: "What is the tower piece on a chess board called?",
      answers: ["Queen", "Rook", "Knight", "Bishop"],
      correct: "Rook",
    },
  ];

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selected, setSelected] = useState("");

  const updateSelected = (ans) => {
    setSelected(ans);
  };

  const handleAnswer = () => {
    if (selected === questions[index].correct) {
      setScore(score + 1);
    }

    setShowAnswer(true);
  };

  const nextQuestion = () => {
    setShowAnswer(false);
    if (index < questions.length) {
      setIndex(index + 1);
    }
  };

  const resetQuiz = () => {
    setIndex(0);
    setScore(0);
    setSelected("");
  };

  return (
    <>
      {index < questions.length ? (
        <div>
          <Question question={questions[index].question}></Question>
          <AnswerList
            list={questions[index].answers}
            onChange={updateSelected}
            selected={selected}
          ></AnswerList>
          <FooterButton
            onSubmit={handleAnswer}
            onNext={nextQuestion}
          ></FooterButton>
          {showAnswer ? (
            <Answer correctAnswer={questions[index].correct}></Answer>
          ) : null}
        </div>
      ) : (
        <Result
          score={score}
          total={questions.length}
          resetQuiz={resetQuiz}
        ></Result>
      )}
    </>
  );
}

export default Quiz;
