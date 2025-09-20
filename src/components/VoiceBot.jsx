import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Mic, MicOff, Volume2, VolumeX, Send, MessageCircle, Bot, User, Sparkles } from 'lucide-react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { generateResponse } from '../lib/gemini';

export default function VoiceBot() {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const {
    isListening,
    transcript,
    isSupported: speechRecognitionSupported,
    startListening,
    stopListening,
    resetTranscript
  } = useSpeechRecognition();

  const {
    speak,
    stop: stopSpeaking,
    isSpeaking,
    isSupported: speechSynthesisSupported
  } = useSpeechSynthesis();

  // Update input text when transcript changes
  useEffect(() => {
    if (transcript) {
      setInputText(transcript);
    }
  }, [transcript]);

  const handleSendMessage = async (message = inputText) => {
    if (!message.trim() || isLoading) return;

    const userMessage = message.trim();
    setMessages(prev => [...prev, { type: 'user', content: userMessage }]);
    setInputText('');
    resetTranscript();
    setIsLoading(true);
    setError('');

    try {
      const response = await generateResponse(userMessage);
      setMessages(prev => [...prev, { type: 'bot', content: response }]);
      
      // Automatically speak the response if speech synthesis is supported
      if (speechSynthesisSupported) {
        speak(response);
      }
    } catch (err) {
      const errorMessage = 'Sorry, I encountered an error. Please try again.';
      setError(errorMessage);
      setMessages(prev => [...prev, { type: 'bot', content: errorMessage }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
      if (transcript) {
        handleSendMessage(transcript);
      }
    } else {
      stopSpeaking();
      startListening();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-pink-400 to-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full mb-4 shadow-2xl transform hover:scale-110 transition-all duration-300">
            <Sparkles className="w-10 h-10 text-white animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2 drop-shadow-lg">
            Voice Bot Interview Assistant
          </h1>
          <p className="text-xl text-cyan-100 font-medium">
            Practice your interview skills with AI-powered conversation
          </p>
        </div>

        <Card className="mb-6 bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:-translate-y-1">
          <CardHeader className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-t-lg">
            <CardTitle className="flex items-center gap-3 text-white">
              <div className="p-2 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg shadow-lg">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold">Conversation</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4 max-h-96 overflow-y-auto mb-6 scrollbar-thin scrollbar-thumb-purple-400 scrollbar-track-transparent">
              {messages.length === 0 && (
                <div className="text-center text-cyan-100 py-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-4 shadow-xl animate-bounce">
                    <Bot className="w-8 h-8 text-white" />
                  </div>
                  <p className="mb-4 text-lg font-medium">Welcome! I'm here to help you practice interview questions.</p>
                  <p className="text-cyan-200 mb-4">Try asking me questions like:</p>
                  <div className="grid gap-3 max-w-md mx-auto">
                    <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-white/20 rounded-lg p-3 text-sm text-cyan-100 hover:scale-105 transition-transform duration-200">
                      "What should we know about your life story?"
                    </div>
                    <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-white/20 rounded-lg p-3 text-sm text-cyan-100 hover:scale-105 transition-transform duration-200">
                      "What's your #1 superpower?"
                    </div>
                    <div className="bg-gradient-to-r from-green-500/20 to-teal-500/20 backdrop-blur-sm border border-white/20 rounded-lg p-3 text-sm text-cyan-100 hover:scale-105 transition-transform duration-200">
                      "What are your top 3 areas for growth?"
                    </div>
                  </div>
                </div>
              )}
              
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                >
                  <div className={`flex items-start gap-3 max-w-xs lg:max-w-md ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
                      message.type === 'user' 
                        ? 'bg-gradient-to-br from-cyan-400 to-blue-600' 
                        : 'bg-gradient-to-br from-purple-500 to-pink-500'
                    }`}>
                      {message.type === 'user' ? (
                        <User className="w-5 h-5 text-white" />
                      ) : (
                        <Bot className="w-5 h-5 text-white" />
                      )}
                    </div>
                    <div
                      className={`px-4 py-3 rounded-2xl shadow-lg backdrop-blur-sm border border-white/20 transform hover:scale-105 transition-all duration-200 ${
                        message.type === 'user'
                          ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white'
                          : 'bg-white/10 text-cyan-100'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.content}</p>
                    </div>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start animate-fadeIn">
                  <div className="flex items-start gap-3 max-w-xs lg:max-w-md">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm border border-white/20 text-cyan-100 px-4 py-3 rounded-2xl shadow-lg">
                      <div className="flex items-center space-x-3">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-600 rounded-full animate-bounce animation-delay-200"></div>
                          <div className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-600 rounded-full animate-bounce animation-delay-400"></div>
                        </div>
                        <span className="text-sm">Thinking...</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={isListening ? "🎤 Listening..." : "Type your message or use voice input..."}
                  className="min-h-[60px] resize-none bg-white/10 backdrop-blur-sm border-white/20 text-cyan-100 placeholder-cyan-300 focus:border-cyan-400 focus:ring-cyan-400/50 rounded-xl shadow-lg"
                  disabled={isLoading}
                />
                {isListening && (
                  <div className="absolute top-2 right-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-lg"></div>
                  </div>
                )}
              </div>
              
              <div className="flex flex-col gap-3">
                {speechRecognitionSupported && (
                  <Button
                    onClick={handleVoiceToggle}
                    variant={isListening ? "destructive" : "outline"}
                    size="icon"
                    className={`h-[60px] w-14 rounded-xl shadow-lg backdrop-blur-sm border-white/20 transition-all duration-300 transform hover:scale-110 ${
                      isListening 
                        ? 'bg-gradient-to-br from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white border-red-400' 
                        : 'bg-white/10 hover:bg-white/20 text-cyan-100 hover:text-white'
                    }`}
                    disabled={isLoading}
                  >
                    {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </Button>
                )}
                
                <Button
                  onClick={() => handleSendMessage()}
                  disabled={!inputText.trim() || isLoading}
                  size="icon"
                  className="h-[60px] w-14 bg-gradient-to-br from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white border-cyan-400 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {error && (
              <div className="mt-4 p-3 bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-lg text-red-200 text-sm">
                {error}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:-translate-y-1">
          <CardHeader className="bg-gradient-to-r from-green-600/20 to-teal-600/20 rounded-t-lg">
            <CardTitle className="text-white flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-green-400 to-teal-600 rounded-lg shadow-lg">
                <Volume2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold">Voice Controls</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-white/20 rounded-xl">
                <div className="p-2 bg-gradient-to-br from-purple-400 to-pink-600 rounded-lg shadow-lg">
                  <Mic className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-cyan-100 font-medium">Speech Recognition</p>
                  <p className="text-sm text-cyan-200">
                    {speechRecognitionSupported ? '✅ Supported' : '❌ Not Supported'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-white/20 rounded-xl">
                <div className="p-2 bg-gradient-to-br from-blue-400 to-cyan-600 rounded-lg shadow-lg">
                  <Volume2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-cyan-100 font-medium">Text-to-Speech</p>
                  <p className="text-sm text-cyan-200">
                    {speechSynthesisSupported ? '✅ Supported' : '❌ Not Supported'}
                  </p>
                </div>
              </div>
            </div>

            {speechSynthesisSupported && isSpeaking && (
              <div className="mb-6 flex justify-center">
                <Button
                  onClick={stopSpeaking}
                  variant="outline"
                  className="bg-white/10 backdrop-blur-sm border-white/20 text-cyan-100 hover:bg-white/20 hover:text-white rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  <VolumeX className="w-4 h-4 mr-2" />
                  Stop Speaking
                </Button>
              </div>
            )}

            <div className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 backdrop-blur-sm border border-white/20 rounded-xl p-6">
              <h3 className="text-cyan-100 font-semibold mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-400" />
                How to use:
              </h3>
              <div className="grid gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">1</div>
                  <p className="text-cyan-200 text-sm">Click the microphone button to start/stop voice input</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-600 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">2</div>
                  <p className="text-cyan-200 text-sm">Type your question in the text area</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-teal-600 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">3</div>
                  <p className="text-cyan-200 text-sm">Press Enter or click Send to submit</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">4</div>
                  <p className="text-cyan-200 text-sm">The bot will respond with voice (if supported) and text</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .scrollbar-thin {
          scrollbar-width: thin;
        }
        .scrollbar-thumb-purple-400 {
          scrollbar-color: rgb(196 181 253) transparent;
        }
      `}</style>
    </div>
  );
}

