
import React, { useState } from 'react'
import { FaSnowflake, FaTrophy } from 'react-icons/fa'

const questions = [
  {
    question: 'On which date is Christmas celebrated?',
    options: ['December 1', 'December 25', 'December 31', 'January 1'],
    answer: 'December 25'
  },
  {
    question: 'Where was Jesus born according to Christian tradition?',
    options: ['Jerusalem', 'Nazareth', 'Bethlehem', 'Rome'],
    answer: 'Bethlehem'
  },
  {
    question: 'What do children traditionally hang for Santa?',
    options: ['Shoes', 'Stockings', 'Hats', 'Bags'],
    answer: 'Stockings'
  },
  {
    question: 'Which plant is traditionally associated with Christmas?',
    options: ['Rose', 'Sunflower', 'Poinsettia', 'Tulip'],
    answer: 'Poinsettia'
  },
  {
    question: 'What is the name of Santa’s famous reindeer with a red nose?',
    options: ['Dasher', 'Comet', 'Rudolph', 'Blitzen'],
    answer: 'Rudolph'
  }
]

const ChristmasQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [checked, setChecked] = useState(false)

  const handleAnswer = () => {
    if (!selectedAnswer) return

    setChecked(true)

    if (selectedAnswer === questions[currentQuestion].answer) {
      setScore((prev) => prev + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion((prev) => prev + 1)
      setSelectedAnswer('')
      setChecked(false)
    } else {
      setFinished(true)
    }
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer('')
    setScore(0)
    setFinished(false)
    setChecked(false)
  }

  const question = questions[currentQuestion]

  return (
    <section className="quiz-section" id="quiz">

      <div className="quiz-overlay"></div>

      <div className="quiz-content">

        <p className="quiz-subtitle">
          <FaSnowflake /> TEST YOUR CHRISTMAS KNOWLEDGE
        </p>

        <h2>Christmas Quiz</h2>

        <p className="quiz-intro">
          How well do you know the magic of Christmas?
          Take the quiz and find out!
        </p>

        <div className="quiz-card">

          {!finished ? (
            <>
              <p className="quiz-progress">
                Question {currentQuestion + 1} of {questions.length}
              </p>

              <div className="quiz-progress-bar">
                <div
                  style={{
                    width: `${((currentQuestion + 1) / questions.length) * 100}%`
                  }}
                ></div>
              </div>

              <h3>{question.question}</h3>

              <div className="quiz-options">
                {question.options.map((option) => (
                  <button
                    key={option}
                    className={`quiz-option ${
                      selectedAnswer === option ? 'selected' : ''
                    } ${
                      checked && option === question.answer ? 'correct' : ''
                    } ${
                      checked && selectedAnswer === option &&
                      selectedAnswer !== question.answer ? 'wrong' : ''
                    }`}
                    onClick={() => !checked && setSelectedAnswer(option)}
                    disabled={checked}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {checked && (
                <p className="quiz-feedback">
                  {selectedAnswer === question.answer
                    ? 'Correct! 🎉'
                    : `Not quite! The correct answer is ${question.answer}.`}
                </p>
              )}

              {!checked ? (
                <button
                  className="quiz-action"
                  onClick={handleAnswer}
                  disabled={!selectedAnswer}
                >
                  Check Answer
                </button>
              ) : (
                <button className="quiz-action" onClick={nextQuestion}>
                  {currentQuestion === questions.length - 1
                    ? 'See My Score'
                    : 'Next Question'}
                </button>
              )}
            </>
          ) : (
            <div className="quiz-result">
              <FaTrophy className="quiz-trophy" />

              <h3>Quiz Completed!</h3>

              <p className="quiz-score">
                {score} / {questions.length}
              </p>

              <p>
                {score === 5
                  ? 'Amazing! You are a Christmas superstar! 🎄'
                  : score >= 3
                  ? 'Wonderful! You know Christmas quite well! ❤️'
                  : 'Good try! Keep exploring the Christmas magic! ✨'}
              </p>

              <button className="quiz-action" onClick={restartQuiz}>
                Play Again
              </button>
            </div>
          )}

        </div>

      </div>
    </section>
  )
}

export default ChristmasQuiz
