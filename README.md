# NLP Based GIF Recommendation System

This project converts a normal GIF search app into a simple AI/NLP project. Instead of only searching the exact word typed by the user, the app analyzes a sentence, detects the user's emotion and intent, extracts useful keywords, and then recommends GIFs using the Giphy API.

## Project Idea

Users can type natural language text such as:

- `I passed my exam and feel amazing`
- `I am stressed because of my project deadline`
- `That moment when Monday starts again`

The app performs lightweight NLP analysis and generates a better GIF search query.

## NLP Features

- Emotion detection: happy, sad, angry, surprised, tired, stressed, neutral
- Intent detection: reaction, celebration, support, work, study, general
- Keyword extraction from the user's sentence
- Negation handling for simple cases such as `not happy`
- Confidence score based on matched emotion words and extracted keywords
- GIF recommendation based on the generated NLP search query

## How It Works

1. The user enters a sentence in the React frontend.
2. `src/utils/nlpAnalyzer.js` tokenizes the sentence.
3. The analyzer compares tokens with emotion and intent lexicons.
4. It extracts important keywords and creates a search query.
5. `src/api/giphyApi.js` sends that generated query to the Giphy API.
6. Recommended GIFs are displayed in a responsive grid.

## Folder Structure

```text
public/
  index.html
src/
  api/
    giphyApi.js
    giphyApi.test.js
  app/
    App.js
    App.test.js
  components/
    AnalysisPanel/
    GifItem/
    GifList/
    GifModal/
    SearchBar/
  styles/
    app.css
  utils/
    nlpAnalyzer.js
    nlpAnalyzer.test.js
```

## Tech Stack

- React
- JavaScript
- Giphy API
- Rule-based NLP
- CSS

## Run Locally

```bash
npm install
npm start
```

Open `http://localhost:3000` in your browser.

## Test and Build

```bash
npm run test:coverage
npm run build
```

## Future Scope

- Replace the rule-based analyzer with a trained ML model.
- Add a Python Flask or FastAPI backend.
- Use Hugging Face Transformers for stronger sentiment analysis.
- Store clicked GIFs and build a recommendation system.
- Add user history and personalized recommendations.
