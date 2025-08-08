# Real-Time Voice Chat with AI Assistant

A sophisticated real-time voice chat application that allows natural conversation with an AI assistant powered by Google's Gemini API. Features continuous listening, interrupt capability, and seamless voice interaction.

## 🎯 Features

### 🎤 Voice Interaction
- **Continuous Speech Recognition** - Always listening for your voice
- **Real-time Interruption** - Cut off AI responses by simply speaking
- **Hands-free Operation** - No need to repeatedly click buttons
- **Auto-restart Listening** - Seamlessly continues conversation after each response

### 🤖 AI Integration
- **Google Gemini 1.5-flash** - Powered by advanced language model
- **Streaming Responses** - Real-time text generation and speech synthesis
- **Context Awareness** - Maintains conversation history for coherent dialogue
- **Docextract.ai Assistant** - Specialized responses about Docextract services

### 🔊 Speech Synthesis
- **Text-to-Speech** - AI responses are spoken aloud
- **Interrupt Capability** - Stop AI speech instantly when you speak
- **Natural Conversation Flow** - Smooth transitions between listening and speaking

### 🌐 WebSocket Communication
- **Real-time Bidirectional** - Instant message exchange
- **Visual Debugging** - On-screen debug logs for troubleshooting
- **Connection Status** - Live connection monitoring

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- Google Gemini API Key
- Modern web browser with microphone access

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/tripathiashwani/real-time-voice-chat.git
   cd real-time-voice-chat
   ```

2. **Set up Python environment**
   ```bash
   python -m venv venv
   # Windows
   venv\Scripts\activate
   # macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure API Key**
   Create a `.env` file in the `server` directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

5. **Start the server**
   ```bash
   cd server
   python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

6. **Open the application**
   Navigate to `http://localhost:8000` in your browser

## 🎮 How to Use

### Starting a Conversation
1. **Grant microphone permissions** when prompted by your browser
2. **Click "🎤 Start Continuous Chat"** to begin
3. **Wait for "🎤 Listening..."** status
4. **Start speaking naturally** - no need to hold buttons

### During Conversation
- **Speak your questions** - AI will process and respond
- **Interrupt anytime** - Simply start talking while AI is speaking
- **Natural flow** - Application automatically switches between listening and responding

### Stopping
- **Click "🛑 Stop Listening"** to end the conversation
- **Or close the browser tab**

## 🏗️ Architecture

### Backend (FastAPI)
```
server/
├── main.py          # FastAPI server with WebSocket endpoints
├── gemini.py        # Gemini API integration with streaming
└── .env            # Environment variables (API keys)
```

### Frontend (Vanilla JavaScript)
```
client/
├── index.html      # User interface
├── script.js       # WebSocket client and speech handling
└── style.css       # Embedded in HTML
```

### Key Components
- **WebSocket Server** - Real-time communication
- **Speech Recognition** - Web Speech API for voice input
- **Speech Synthesis** - Text-to-speech for AI responses
- **Gemini Integration** - Streaming AI responses
- **Interrupt System** - Advanced speech management

## 🔧 Technical Details

### Speech Recognition
- **Continuous Mode** - Always listening for interruptions
- **Interim Results** - Instant speech detection
- **Auto-restart** - Seamless conversation flow
- **Error Recovery** - Handles speech recognition failures

### AI Response Processing
- **Streaming Parser** - Processes Gemini's JSON stream
- **Text Extraction** - Pulls response text from API format
- **Real-time Display** - Updates UI as response generates
- **Context Management** - Maintains conversation history

### WebSocket Communication
```javascript
// Connection established
ws://localhost:8000/ws

// Message format
{
  "type": "user_message",
  "content": "transcribed speech text"
}
```

## 🛠️ Configuration

### Environment Variables
```env
GEMINI_API_KEY=your_api_key_here
```

### Speech Settings
- **Language**: English (India) - `en-IN`
- **Continuous**: `true` for interrupt capability
- **Interim Results**: `true` for faster detection

### AI Configuration
- **Model**: `gemini-1.5-flash`
- **Temperature**: `0.9` for natural responses
- **Max Tokens**: `100` for concise answers

## 🔍 Troubleshooting

### Common Issues

**Microphone not working**
- Check browser permissions
- Ensure HTTPS or localhost
- Try different browser

**WebSocket connection fails**
- Verify server is running on port 8000
- Check firewall settings
- Look at browser console for errors

**AI not responding**
- Verify Gemini API key is correct
- Check server logs for API errors
- Ensure internet connection

**Speech synthesis not working**
- Check browser speech synthesis support
- Verify audio output settings
- Try different browser

### Debug Information
- **Visual debugging** available in the web interface
- **Server logs** show WebSocket and API activity
- **Browser console** displays client-side errors

## 📝 API Reference

### WebSocket Endpoints
- `GET /` - Serve main application
- `WS /ws` - WebSocket connection for real-time chat
- `GET /test` - Health check endpoint

### Gemini API Integration
- **Endpoint**: `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:streamGenerateContent`
- **Method**: POST with streaming response
- **Authentication**: API key in query parameters

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Google Gemini API** - AI language model
- **FastAPI** - Modern web framework
- **Web Speech API** - Browser speech capabilities
- **WebSocket** - Real-time communication protocol

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Check the troubleshooting section
- Review server and browser logs

---

**Built with ❤️ for natural voice interaction with AI**

A FastAPI-based real-time voice chat application with interruption handling capabilities.

## Features

- 🎤 Real-time speech recognition
- 🔊 Text-to-speech with voice customization
- 🔄 WebSocket-based real-time communication
- ⚡ User interruption handling
- 🎚️ Adjustable voice settings (rate, volume)
- 📱 Web-based interface
- 🔧 Modular and extensible architecture

## Project Structure

```
real-time-voice-chat/
├── app/
│   ├── __init__.py
│   ├── core/
│   │   ├── __init__.py
│   │   ├── config.py          # Configuration settings
│   │   └── logging.py         # Logging setup
│   ├── models/
│   │   ├── __init__.py
│   │   └── schemas.py         # Pydantic models
│   ├── routers/
│   │   ├── __init__.py
│   │   ├── voice_chat.py      # REST API endpoints
│   │   └── websocket_handler.py # WebSocket handling
│   ├── services/
│   │   ├── __init__.py
│   │   ├── chat_service.py    # Chat logic
│   │   ├── voice_service.py   # Voice processing
│   │   └── websocket_manager.py # WebSocket management
│   └── static/
│       └── index.html         # Web interface
├── logs/                      # Application logs
├── main.py                    # FastAPI application entry point
├── requirements.txt           # Python dependencies
├── .env                       # Environment variables
├── .gitignore
└── README.md
```

## Quick Start

### 1. Install Dependencies

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Configure Environment

The `.env` file is already configured with default settings. You can update it with your API keys if using external services:

```
OPENAI_API_KEY=your_openai_api_key_here
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
```

### 3. Run the Application

```bash
# Development mode with auto-reload
python main.py

# Or using uvicorn directly
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 4. Access the Application

- Web Interface: http://localhost:8000/static/index.html
- API Documentation: http://localhost:8000/docs
- Health Check: http://localhost:8000/health

## API Endpoints

### REST API

- `POST /api/v1/sessions` - Create a new chat session
- `GET /api/v1/sessions/{session_id}` - Get session details
- `POST /api/v1/sessions/{session_id}/messages` - Send a message
- `PUT /api/v1/sessions/{session_id}/voice-settings` - Update voice settings

### WebSocket

- `WS /ws/voice/{session_id}` - Real-time voice communication

## Usage

### Web Interface

1. Open the web interface at http://localhost:8000/static/index.html
2. Click "Connect" to establish a WebSocket connection
3. Click "Start Listening" to begin voice input
4. Speak into your microphone
5. The bot will respond with synthesized speech
6. Use "Interrupt" to stop the bot mid-sentence
7. Adjust voice settings using the sliders 
