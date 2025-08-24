
import { useState } from "react";
import { Options } from "./options";
import "./QuizApp.css";
export function QuizApp() {
  const [mcqs, setMcqs] = useState([]);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);

  async function getQuizQuestions() {
    const data = await fetch(
      "https://opentdb.com/api.php?amount=10&category=9&difficulty=easy&type=multiple"); 
    const questions = await data.json();
    setMcqs(questions.results);
    setQuizStarted(true);
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false)
  }
  function nextQuestion() {

    if (mcqs[currentQuestionIndex].correct_answer === answer) {
      setScore(score + 10);
    }
    if (currentQuestionIndex < mcqs.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizStarted(false);
      setShowResult(true)
    }
  }
  function handleAnswer(answer) {
    setAnswer(answer);
  }


  return (

    <div className="quiz-container">
      <h1 className="text-green-500 font-bold">Quiz App</h1>
      {!quizStarted && <button onClick={getQuizQuestions}>Start Quiz</button>}
      {quizStarted && (
        <>
          <h3>Question: {currentQuestionIndex + 1} </h3>
          <h2 className="question">{mcqs[currentQuestionIndex].question}</h2>
          <div className="options">
            <Options
              correctAnswer={mcqs[currentQuestionIndex].correct_answer}

              incorrectAnswer={mcqs[currentQuestionIndex].incorrect_answers}
              onAnswer={handleAnswer}
            />
          </div>
          <button onClick={nextQuestion}>Next Question</button>
        </>
      )}
      {showResult && (

        <div className="result">
          <h2>Score: {score}</h2>
          {score > 50 ? (
            <img src="https://cliply.co/wp-content/uploads/2021/07/392107260_SUNGLASSES_EMOJI_400px.gif" alt="" />
          ) : (<img src="https://media.lordicon.com/icons/wired/gradient/263-emoji-sad.gif" alt="" />

          )}
        </div>
      )}
    </div>
  );
}

