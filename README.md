# Voice Bot Interview Assistant

A React-based voice bot application designed for practicing job interview questions. Built for the 100x AI Agent Team interview assessment.

## Features

- **Voice Recognition**: Speak your questions using the microphone button
- **Text-to-Speech**: Bot responses are automatically spoken aloud
- **AI-Powered Responses**: Uses Google Gemini API to generate contextual interview responses
- **Modern UI**: Clean, responsive interface built with React and Tailwind CSS
- **Real-time Conversation**: Interactive chat interface with conversation history

## Technology Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS, shadcn/ui components
- **AI Integration**: Google Gemini API (@google/generative-ai)
- **Speech Features**: Web Speech API (built-in browser support)
- **Icons**: Lucide React

## Prerequisites

- Node.js (version 16 or higher)
- pnpm (recommended) or npm
- Modern web browser with Speech API support (Chrome, Edge, Safari)

## Installation & Setup

1. **Make files**

2. **Navigate to the project directory**:
   ```bash
   cd voice-bot-interview
   ```

3. **Install dependencies**:
   ```bash
   pnpm install
   # or
   npm install
   ```

4. **Start the development server**:
   ```bash
   pnpm run dev
   # or
   npm run dev
   ```

5. **Open your browser** and navigate to `http://localhost:5173`

## Usage Instructions

### Getting Started
1. Open the application in your web browser
2. You'll see a welcome message with sample questions to try

### Using Voice Input
1. Click the **microphone button** (blue) to start voice recording
2. Speak your interview question clearly
3. Click the microphone button again to stop recording
4. The bot will automatically process and respond to your question

### Using Text Input
1. Type your question in the text area
2. Press **Enter** or click the **Send button** (orange)
3. The bot will respond both in text and voice (if supported)

### Sample Questions to Try
- "What should we know about your life story in a few sentences?"
- "What's your #1 superpower?"
- "What are the top 3 areas you'd like to grow in?"
- "What misconception do your coworkers have about you?"
- "How do you push your boundaries and limits?"

## Browser Compatibility

### Speech Recognition Support
- ✅ Chrome (recommended)
- ✅ Edge
- ✅ Safari (limited)
- ❌ Firefox (not supported)

### Text-to-Speech Support
- ✅ All modern browsers

## Project Structure

```
voice-bot-interview/
├── src/
│   ├── components/
│   │   ├── ui/           # shadcn/ui components
│   │   └── VoiceBot.jsx  # Main voice bot component
│   ├── hooks/
│   │   ├── useSpeechRecognition.js
│   │   └── useSpeechSynthesis.js
│   ├── lib/
│   │   └── gemini.js     # Gemini API integration
│   ├── App.jsx
│   └── main.jsx
├── public/
├── package.json
└── README.md
```

## API Configuration

The application uses Google Gemini API with a pre-configured API key. The bot is programmed to respond as a job candidate for the 100x AI Agent Team position.

## Troubleshooting

### Voice Recognition Not Working
- Ensure you're using a supported browser (Chrome recommended)
- Check that microphone permissions are granted
- Try refreshing the page and allowing microphone access

### No Audio Output
- Check your browser's audio settings
- Ensure system volume is turned up
- Try clicking the "Stop Speaking" button if audio seems stuck

### API Errors
- Check your internet connection
- Refresh the page if you see persistent errors
- The application will display error messages if the AI service is unavailable

## Development Commands

```bash
# Start development server
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview

# Lint code
pnpm run lint
```

## Notes

- This application is designed for interview practice and demonstration purposes
- The AI responses are generated based on a predefined persona for the 100x AI Agent Team role
- Voice features require HTTPS in production environments
- The application works best in Chrome for full voice functionality



