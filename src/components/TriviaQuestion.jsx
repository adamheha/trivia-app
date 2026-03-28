import { Card, CardContent, Typography, Button, Stack, Chip } from "@mui/material";
import he from "he";

function TriviaQuestion({ questionData, onAnswer }) {
  const {
    id,
    question,
    answers,
    correctAnswer,
    selectedAnswer,
    isCorrect,
  } = questionData;

  function getButtonProps(answer) {
    if (selectedAnswer === null) {
      return {
        color: "primary",
        variant: "contained",
      };
    }

    if (answer === correctAnswer) {
      return {
        color: "success",
        variant: "contained",
      };
    }

    if (answer === selectedAnswer && answer !== correctAnswer) {
      return {
        color: "error",
        variant: "contained",
      };
    }

    return {
      color: "inherit",
      variant: "outlined",
    };
  }

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {he.decode(question)}
        </Typography>

        <Stack spacing={2} sx={{ mt: 2 }}>
          {answers.map((answer, index) => {
            const buttonProps = getButtonProps(answer);

            return (
              <Button
                key={index}
                {...buttonProps}
                onClick={() => onAnswer(id, answer)}
                disabled={selectedAnswer !== null}
                sx={{
                  justifyContent: "flex-start",
                  textTransform: "none",
                  py: 1.5,
                }}
              >
                {he.decode(answer)}
              </Button>
            );
          })}
        </Stack>

        {selectedAnswer !== null && (
          <Stack direction="row" spacing={2} sx={{ mt: 2, alignItems: "center" }}>
            <Chip
              label={isCorrect ? "Correct" : "Incorrect"}
              color={isCorrect ? "success" : "error"}
            />
            {!isCorrect && (
              <Typography>
                Correct answer: {he.decode(correctAnswer)}
              </Typography>
            )}
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}

export default TriviaQuestion;