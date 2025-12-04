# AI-Assisted Knowledge Quiz

An interactive web application that generates dynamic quiz questions on any topic using Google's Gemini AI. Users can test their knowledge and receive personalized AI feedback based on their performance.

---

## 1. Project Setup & Demo

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API Key

### Installation & Setup

1. Clone the repository:
```bash
git clone https://github.com/maaz1604/Ai-Quiz.git
cd ai-quiz
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Demo
[Hosted Link - Add your deployment URL here]

---

## 2. Problem Understanding

### Challenge
Create an interactive quiz application that leverages AI to:
- Generate quiz questions dynamically based on user-provided topics
- Present questions in an engaging, user-friendly interface
- Evaluate user performance and provide personalized feedback

### Assumptions Made
- Users have a stable internet connection for API calls
- Topics provided are general knowledge areas (React, History, Science, etc.)
- Each quiz consists of 5 multiple-choice questions
- Questions should be generated in real-time based on the topic
- AI feedback should be contextual and encouraging
- Users should be able to navigate between questions before submitting
- The application is web-based (React + Vite)

### Key Requirements
1. Dynamic quiz generation using Google Gemini AI
2. Real-time question fetching with loading states
3. Progress tracking and navigation between questions
4. Score calculation and personalized AI feedback
5. Clean, responsive UI with smooth user experience

---

## 3. AI Prompts & Iterations

### Initial Prompt (Quiz Generation)
**Prompt v1:**
```
Generate 5 quiz questions about [topic]
```
**Issues:** Returned unstructured text, inconsistent formatting, sometimes included explanations.

**Prompt v2 (Refined):**
```javascript
`You are a quiz generator. Create 5 multiple-choice questions about "${topic}".
Requirements:
1. Return ONLY a valid JSON array.
2. Do not add any markdown formatting.
3. Format: [{"id": 1, "question": "...", "options": [], "correctAnswer": "..."}]`
```
**Result:** ✅ Consistent JSON structure, clean parsing, 4 options per question.

### Feedback Generation Prompt
**Prompt v1:**
```
The user scored [score] out of [total] in a quiz about [topic]. Give feedback.
```
**Issues:** Generic feedback, too long, not personalized enough.

**Prompt v2 (Refined):**
```javascript
`The user just took a quiz on the topic: "${topic}".
They scored ${score} out of ${totalQuestions}.

Write a short, encouraging, and specific feedback paragraph (max 2 sentences).
- If the score is low, be supportive and suggest what to study.
- If the score is high, praise their specific knowledge in this field.
- Talk directly to the user ("You...").`
```
**Result:** ✅ Personalized, concise, topic-specific feedback with appropriate tone based on score.

### Challenges & Solutions
1. **JSON Parsing Errors**: Gemini sometimes wrapped responses in markdown code blocks
   - *Solution*: Added regex to strip markdown formatting before parsing
   
2. **Loading States**: Initial implementation blocked UI during API calls
   - *Solution*: Implemented separate loading screens and async feedback generation
   
3. **Error Handling**: Network failures caused crashes
   - *Solution*: Added try-catch blocks with fallback messages

---

## 4. Architecture & Code Structure

### Project Structure
```
ai-quiz/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── TopicSelection.jsx    # Initial topic input screen
│   │   ├── Loader.jsx            # Loading animation
│   │   ├── QuizScreen.jsx        # Quiz question display & navigation
│   │   └── ResultScreen.jsx      # Score display & AI feedback
│   ├── aiService.js     # Google Gemini AI integration
│   ├── App.jsx          # Main app component & state management
│   ├── App.css          # Styling
│   └── main.jsx         # Entry point
├── .env                 # Environment variables (API key)
├── package.json         # Dependencies
└── vite.config.js       # Vite configuration
```

### Component Architecture

#### `App.jsx` - Main Controller
- **State Management**: Uses React hooks (`useState`) to manage:
  - Current screen/view (start, loading, quiz, result)
  - Topic selection and quiz questions
  - User answers and score
  - Current question index
  - AI feedback and loading states
  
- **Navigation Flow**:
  ```
  TopicSelection → Loader → QuizScreen → ResultScreen
  ```

- **Key Functions**:
  - `startQuiz()`: Triggers AI question generation
  - `handleAnswer()`: Records user selections
  - `handleNext()/handlePrev()`: Question navigation
  - `handleSubmit()`: Calculates score and fetches AI feedback
  - `resetQuiz()`: Returns to start screen

#### `aiService.js` - AI Integration Layer
- **`generateQuizQuestions(topic)`**: 
  - Calls Google Gemini API to generate quiz questions
  - Parses and validates JSON response
  - Error handling with fallback
  
- **`generateAIFeedback(topic, score, totalQuestions)`**:
  - Generates personalized feedback based on performance
  - Contextual messaging based on score percentage
  - Fallback message for API failures

#### Component Breakdown

**`TopicSelection.jsx`**
- User input for quiz topic
- Form validation (prevents empty submissions)
- Triggers quiz generation

**`Loader.jsx`**
- Displays loading animation during API call
- Shows selected topic

**`QuizScreen.jsx`**
- Displays current question with options
- Progress bar (visual progress indicator)
- Question counter (e.g., "Question 2 of 5")
- Highlights selected answers
- Navigation buttons (Previous/Next)
- Submit button on last question
- Validates all questions answered before submission

**`ResultScreen.jsx`**
- Score display (X/5 format)
- AI-generated personalized feedback
- Loading state for feedback generation
- "Try New Topic" button to restart

### State Management
- **React State**: Uses component-level state with `useState` hooks
- **Props Drilling**: State passed down through component hierarchy
- **Single Source of Truth**: All state managed in `App.jsx`

### Styling
- Custom CSS with responsive design
- Card-based layout for modern look
- Color-coded buttons and progress indicators
- Smooth transitions and hover effects
- Loading spinner animation

---

## 5. Screenshots / Screen Recording

### Application Flow

1. **Topic Selection Screen**
   - User enters a topic (e.g., "React", "Space", "History")
   - Clean input field with "Generate Quiz" button

2. **Loading Screen**
   - Animated spinner
   - "AI is generating questions for: [topic]..." message

3. **Quiz Screen**
   - Progress bar showing completion percentage
   - Question counter (e.g., "Question 2 of 5")
   - Multiple choice options with visual selection
   - Previous/Next navigation buttons
   - Submit button appears on last question

4. **Result Screen**
   - Score displayed in circular format
   - AI-generated personalized feedback
   - "Try New Topic" button to restart

[Add screenshots or screen recording link here]

---

## 6. Known Issues / Improvements

### Current Limitations

1. **API Rate Limiting**
   - Issue: No handling for Gemini API rate limits
   - Improvement: Implement retry logic and rate limit detection

2. **Offline Support**
   - Issue: App requires internet connection
   - Improvement: Cache previously generated quizzes, offline mode with default questions

3. **Question Quality Validation**
   - Issue: No validation of generated question difficulty or quality
   - Improvement: Add prompt engineering for difficulty levels, validate option diversity

4. **Answer Review**
   - Issue: Users cannot review correct answers after submission
   - Improvement: Add detailed review screen showing correct vs. selected answers with explanations

5. **No User Persistence**
   - Issue: Quiz progress/history is lost on refresh
   - Improvement: Implement localStorage or backend to save user progress and history

6. **Single Language Support**
   - Issue: Only supports English
   - Improvement: Multi-language support with i18n

### Future Enhancements

- **Difficulty Selection**: Allow users to choose Easy/Medium/Hard
- **Timed Mode**: Add countdown timer for each question
- **Leaderboard**: Track and display high scores
- **Categories**: Pre-defined topic categories for quick selection
- **Detailed Analytics**: Show performance trends over time
- **Social Sharing**: Share scores on social media
- **Accessibility**: Screen reader support, keyboard navigation
- **Backend Integration**: User accounts, quiz history, saved topics
- **Question Bank**: Cache generated questions to reduce API calls

---

## 7. Bonus Work

### Additional Features Implemented

✨ **Progressive Loading**
- Separate loading states for quiz generation and feedback
- User sees score immediately while feedback loads asynchronously

✨ **Progress Visualization**
- Dynamic progress bar showing quiz completion percentage
- Visual question counter for better UX

✨ **Navigation System**
- Full navigation between questions (Previous/Next buttons)
- Allows users to review and change answers before submitting

✨ **Smart Answer Tracking**
- Persists selected answers when navigating between questions
- Visual indication of selected options

✨ **Responsive Design**
- Mobile-friendly layout
- Adapts to different screen sizes
- Touch-friendly buttons

✨ **Error Handling**
- Graceful fallbacks for API failures
- User-friendly error messages
- Prevents crashes from malformed responses

✨ **Dynamic Feedback**
- AI analyzes performance and provides contextual advice
- Encouragement for low scores, praise for high scores
- Topic-specific suggestions

✨ **Modern UI/UX**
- Clean, minimalist design
- Smooth transitions and hover effects
- Color-coded states (selected options, disabled buttons)
- Loading animations for better perceived performance

---

## Technologies Used

- **Frontend**: React 19, Vite
- **AI Service**: Google Gemini AI (gemini-2.5-flash model)
- **Styling**: Custom CSS
- **Package Manager**: npm
- **Development Tools**: ESLint

---

## API Configuration

This app uses the Google Gemini API. To get your API key:
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to your `.env` file as `VITE_GEMINI_API_KEY`

---

## Author

Maaz Amir

---

## Acknowledgments

- Google Gemini AI for powering the quiz generation
- React and Vite communities for excellent documentation
