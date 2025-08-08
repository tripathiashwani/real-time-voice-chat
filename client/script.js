const socket = new WebSocket(`ws://localhost:8000/ws`);
let fullResponse = "";

// Debug logging function that shows on webpage
function debugLog(message) {
  const debugDiv = document.getElementById('debugLog');
  if (debugDiv) {
    const timestamp = new Date().toLocaleTimeString();
    debugDiv.innerHTML += `[${timestamp}] ${message}<br>`;
    debugDiv.scrollTop = debugDiv.scrollHeight;
  }
  console.log(message);
}

// Initial debug logs
debugLog("🔌 Attempting WebSocket connection to: ws://localhost:8000/ws");
debugLog("🌐 Current location: " + location.host);
debugLog("📁 Script loaded successfully");

// Visual feedback elements
const statusDiv = document.getElementById('status');
const transcriptDiv = document.getElementById('transcript');
const responseDiv = document.getElementById('response');
const userTextSpan = document.getElementById('userText');
const aiTextSpan = document.getElementById('aiText');

function updateStatus(message, className = '') {
  statusDiv.textContent = message;
  statusDiv.className = `status ${className}`;
  debugLog("📊 Status: " + message);
}

socket.onmessage = (event) => {
  console.log("Raw message received:", event.data);
  updateStatus("Receiving AI response...", "processing");
  
  try {
    // Try to parse as JSON (Gemini response format)
    const data = JSON.parse(event.data);
    if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) {
      const text = data.candidates[0].content.parts[0].text;
      if (text) {
        fullResponse += text;
        console.log("Accumulated response:", fullResponse);
        aiTextSpan.textContent = fullResponse;
        responseDiv.style.display = 'block';
        // Speak the accumulated response so far
        speak(fullResponse);
      }
    }
  } catch (e) {
    // If not JSON, treat as plain text
    fullResponse += event.data;
    console.log("Plain text response:", fullResponse);
    aiTextSpan.textContent = fullResponse;
    responseDiv.style.display = 'block';
    speak(fullResponse);
  }
};

socket.onopen = () => {
  debugLog("✅ WebSocket connected successfully!");
  updateStatus("✅ Connected! Ready to listen...");
  fullResponse = ""; // Reset response when connection opens
};

socket.onclose = (event) => {
  debugLog("❌ WebSocket disconnected: " + event.code + " " + event.reason);
  updateStatus(`❌ Disconnected (${event.code})`, "error");
};

socket.onerror = (error) => {
  debugLog("💥 WebSocket error: " + error);
  updateStatus("💥 Connection error", "error");
};

const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.lang = "en-IN";
recognition.continuous = true; // Enable continuous recognition for interruption
recognition.interimResults = true; // Enable interim results for faster detection

let isListening = false;
let autoRestart = true; // Enable auto-restart by default
let isSpeaking = false; // Track if AI is currently speaking

function startListening() {
  if (isListening) {
    console.log("Already listening...");
    return;
  }
  
  // Interrupt AI speech if it's currently speaking
  if (isSpeaking) {
    console.log("Interrupting AI speech...");
    speechSynthesis.cancel();
    isSpeaking = false;
  }
  
  console.log("Starting speech recognition...");
  updateStatus("🎤 Listening... Speak now!", "listening");
  isListening = true;
  
  try {
    recognition.start();
  } catch (e) {
    console.error("Recognition start error:", e);
    updateStatus("Error starting speech recognition");
    isListening = false;
  }
}

function stopListening() {
  autoRestart = false;
  recognition.stop();
  isListening = false;
  // Also stop any ongoing speech
  if (isSpeaking) {
    speechSynthesis.cancel();
    isSpeaking = false;
  }
  updateStatus("🛑 Stopped listening");
}

recognition.onresult = function(event) {
  // Get the latest result
  const result = event.results[event.results.length - 1];
  const transcript = result[0].transcript.trim();
  
  // Only process final results (not interim)
  if (result.isFinal && transcript.length > 0) {
    console.log("Recognized text:", transcript);
    
    // Immediately stop any ongoing speech when user speaks
    if (isSpeaking) {
      console.log("User interrupted - stopping AI speech");
      speechSynthesis.cancel();
      isSpeaking = false;
    }
    
    // Show what user said
    userTextSpan.textContent = transcript;
    transcriptDiv.style.display = 'block';
    
    updateStatus("Processing your question...", "processing");
    fullResponse = ""; // Reset response when new question is asked
    responseDiv.style.display = 'none'; // Hide previous response
    socket.send(transcript);
    
    // Don't set isListening to false - keep listening for interruptions
  } else if (result.isFinal === false && isSpeaking && transcript.length > 2) {
    // If we detect speech while AI is speaking (interim result), interrupt immediately
    console.log("Interim speech detected during AI speaking - preparing to interrupt");
    debugLog("🎤 Speech detected, preparing to interrupt...");
  }
};

recognition.onerror = function(event) {
  console.error("Speech recognition error:", event.error);
  updateStatus(`Speech error: ${event.error}`);
  isListening = false;
  
  // Auto-restart after error (except for certain errors)
  if (autoRestart && event.error !== 'aborted' && event.error !== 'no-speech') {
    setTimeout(() => {
      if (autoRestart && !isListening) {
        startListening();
      }
    }, 1000);
  }
};

recognition.onend = function() {
  console.log("Speech recognition ended");
  isListening = false;
  
  // Auto-restart listening for continuous mode
  if (autoRestart) {
    setTimeout(() => {
      if (autoRestart && !isListening) {
        console.log("Auto-restarting speech recognition...");
        startListening();
      }
    }, 100); // Very short delay for seamless experience
  }
};

function speak(text) {
  // Clean up the text before speaking
  const cleanText = text.trim().replace(/[{}"\[\]]/g, '');
  
  if (!cleanText || cleanText.length === 0) {
    console.log("No text to speak");
    return;
  }

  // Cancel any previous speech before starting new one
  speechSynthesis.cancel();
  console.log("Speaking text:", cleanText);
  updateStatus("🔊 Speaking response...", "speaking");
  isSpeaking = true;
  
  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = "en-IN";
  utterance.rate = 0.9; // Slightly slower for clarity
  utterance.pitch = 1;
  utterance.volume = 1;
  
  // Add event listeners
  utterance.onstart = () => {
    console.log("Speech started");
    updateStatus("🔊 Speaking...", "speaking");
    isSpeaking = true;
  };
  utterance.onend = () => {
    console.log("Speech ended");
    isSpeaking = false;
    updateStatus("Ready to listen...");
    
    // Auto-restart listening after speaking finishes (only if not interrupted)
    if (autoRestart && !isListening) {
      setTimeout(() => {
        if (autoRestart && !isListening && !isSpeaking) {
          startListening();
        }
      }, 500);
    }
  };
  utterance.onerror = (e) => {
    console.error("Speech error:", e);
    isSpeaking = false;
    updateStatus("Speech error occurred");
    
    // Auto-restart listening even after speech error
    if (autoRestart && !isListening) {
      setTimeout(() => {
        if (autoRestart && !isListening && !isSpeaking) {
          startListening();
        }
      }, 1000);
    }
  };
  
  // Check if speech synthesis is available
  if ('speechSynthesis' in window) {
    speechSynthesis.speak(utterance);
  } else {
    console.error("Speech synthesis not supported");
    updateStatus("Speech synthesis not supported");
    isSpeaking = false;
  }
}

// Test function
function testConnection() {
  debugLog("🧪 Testing connection...");
  updateStatus("🧪 Testing connection...", "processing");
  
  debugLog("🔍 WebSocket readyState: " + socket.readyState);
  
  if (socket.readyState === WebSocket.OPEN) {
    debugLog("✅ WebSocket is open, sending test message");
    socket.send("test message from frontend");
    updateStatus("✅ Test message sent!", "processing");
  } else if (socket.readyState === WebSocket.CONNECTING) {
    debugLog("⏳ WebSocket is still connecting...");
    updateStatus("⏳ Still connecting...", "listening");
  } else if (socket.readyState === WebSocket.CLOSED) {
    debugLog("❌ WebSocket is closed");
    updateStatus("❌ Connection is closed", "error");
  } else {
    debugLog("⚠️ WebSocket state: " + socket.readyState);
    updateStatus("⚠️ Unknown connection state", "error");
  }
}
