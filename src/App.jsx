import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  CircularProgress,
  Box,
  Alert,
  LinearProgress,
} from "@mui/material";
import TriviaQuestion from "./components/TriviaQuestion";
import TriviaControls from "./components/TriviaControls";
import { fetchTriviaQuestions } from "./services/triviaApi";

function shuffleArray(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function App() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [score, setScore] = useState(0);

  const [amount, setAmount] = useState(5);
  const [category, setCategory] = useState("any");

  async function loadQuestions() {
    setLoading(true);
    setError("");
    setScore(0);

    try {
      const data = await fetchTriviaQuestions(amount, category);

      if (!data || data.length === 0) {
        setQuestions([]);
        setError("No questions returned. Try a different category or amount.");
        return;
      }

      const formatted = data.map((q, index) => {
        const questionText =
          typeof q.question === "string" ? q.question : q.question.text;

        const allAnswers = shuffleArray([
          ...q.incorrectAnswers,
          q.correctAnswer,
        ]);

        return {
          id: index,
          question: questionText,
          correctAnswer: q.correctAnswer,
          answers: allAnswers,
          selectedAnswer: null,
          isCorrect: null,
        };
      });

      setQuestions(formatted);
    } catch (err) {
      setQuestions([]);
      setError("Could not load trivia questions.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadQuestions();
  }, []);

  function handleAnswer(questionId, answer) {
    let earnedPoint = false;

    setQuestions((prevQuestions) =>
      prevQuestions.map((q) => {
        if (q.id !== questionId || q.selectedAnswer !== null) {
          return q;
        }

        const correct = answer === q.correctAnswer;
        if (correct) {
          earnedPoint = true;
        }

        return {
          ...q,
          selectedAnswer: answer,
          isCorrect: correct,
        };
      })
    );

    if (earnedPoint) {
      setScore((prev) => prev + 1);
    }
  }

  const answeredCount = questions.filter((q) => q.selectedAnswer !== null).length;
  const allAnswered = questions.length > 0 && answeredCount === questions.length;
  const progressValue =
    questions.length === 0 ? 0 : (answeredCount / questions.length) * 100;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" gutterBottom>
        Trivia Game
      </Typography>

      <Typography variant="h6" sx={{ mb: 1 }}>
        Score: {score} / {questions.length}
      </Typography>

      <Typography variant="body1" sx={{ mb: 1 }}>
        Answered: {answeredCount} / {questions.length}
      </Typography>

      <LinearProgress
        variant="determinate"
        value={progressValue}
        sx={{ mb: 3, height: 10, borderRadius: 5 }}
      />

      <TriviaControls
        amount={amount}
        setAmount={setAmount}
        category={category}
        setCategory={setCategory}
        onGenerate={loadQuestions}
        disableGenerate={!allAnswered && questions.length > 0}
      />

      {!allAnswered && questions.length > 0 && (
        <Alert severity="info" sx={{ mb: 3 }}>
          Answer all current questions before generating new ones.
        </Alert>
      )}

      {allAnswered && questions.length > 0 && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Nice job! You finished this round. You can now generate more questions.
        </Alert>
      )}

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {error && !loading && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {!loading &&
        questions.map((q) => (
          <TriviaQuestion
            key={q.id}
            questionData={q}
            onAnswer={handleAnswer}
          />
        ))}
    </Container>
  );
}

export default App;