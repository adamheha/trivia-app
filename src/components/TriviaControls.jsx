import {
  Card,
  CardContent,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Stack,
} from "@mui/material";

function TriviaControls({
  amount,
  setAmount,
  category,
  setCategory,
  onGenerate,
  disableGenerate,
}) {
  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Quiz Settings
        </Typography>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <FormControl fullWidth>
            <InputLabel id="amount-label">Amount</InputLabel>
            <Select
              labelId="amount-label"
              value={amount}
              label="Amount"
              onChange={(e) => setAmount(e.target.value)}
            >
              <MenuItem value={3}>3</MenuItem>
              <MenuItem value={5}>5</MenuItem>
              <MenuItem value={10}>10</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel id="category-label">Category</InputLabel>
            <Select
              labelId="category-label"
              value={category}
              label="Category"
              onChange={(e) => setCategory(e.target.value)}
            >
              <MenuItem value="any">Any</MenuItem>
              <MenuItem value="music">Music</MenuItem>
              <MenuItem value="sport_and_leisure">Sport & Leisure</MenuItem>
              <MenuItem value="film_and_tv">Film & TV</MenuItem>
              <MenuItem value="arts_and_literature">Arts & Literature</MenuItem>
              <MenuItem value="history">History</MenuItem>
              <MenuItem value="society_and_culture">Society & Culture</MenuItem>
              <MenuItem value="science">Science</MenuItem>
              <MenuItem value="geography">Geography</MenuItem>
              <MenuItem value="food_and_drink">Food & Drink</MenuItem>
              <MenuItem value="general_knowledge">General Knowledge</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant="contained"
            onClick={onGenerate}
            disabled={disableGenerate}
            sx={{ minWidth: 180 }}
          >
            Generate Questions
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default TriviaControls;