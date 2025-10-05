"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, Send, Sparkles, Heart, Frown, Smile, Meh, AlertCircle } from "lucide-react";

export default function EmotionDetector() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageMessage, setImageMessage] = useState(null);

  const handleSubmit = async () => {
    if (!text) return;
    setLoading(true);

    try {
      const res = await fetch("https://emoter-backend.onrender.com/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();
      setResult(data.prediction);
    } catch (err) {
      console.error(err);
      setResult("Error detecting emotion");
    }

    setLoading(false);
  };

  const handleImageUpload = () => {
    setImageMessage("⚠️ Image-based emotion detection is not available yet. Coming soon!");
    setTimeout(() => setImageMessage(null), 5000);
  };

  const getEmotionIcon = (emotion) => {
    if (!emotion) return null;
    const lower = emotion.toLowerCase();
    
    if (lower.includes("happy") || lower.includes("joy")) return <Smile className="w-12 h-12 text-yellow-500" />;
    if (lower.includes("sad") || lower.includes("unhappy")) return <Frown className="w-12 h-12 text-blue-500" />;
    if (lower.includes("love") || lower.includes("affection")) return <Heart className="w-12 h-12 text-pink-500" />;
    if (lower.includes("anger") || lower.includes("angry")) return <AlertCircle className="w-12 h-12 text-red-500" />;
    return <Meh className="w-12 h-12 text-gray-500" />;
  };

  const getEmotionColor = (emotion) => {
    if (!emotion) return "from-purple-500 to-indigo-600";
    const lower = emotion.toLowerCase();
    
    if (lower.includes("happy") || lower.includes("joy")) return "from-yellow-400 to-orange-500";
    if (lower.includes("sad") || lower.includes("unhappy")) return "from-blue-400 to-indigo-600";
    if (lower.includes("love") || lower.includes("affection")) return "from-pink-400 to-rose-600";
    if (lower.includes("anger") || lower.includes("angry")) return "from-red-400 to-orange-600";
    return "from-purple-500 to-indigo-600";
  };

  return (
    <div className={`min-h-screen flex items-center justify-center bg-gradient-to-br ${getEmotionColor(result)} p-6 transition-all duration-700`}>
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-300 rounded-full mix-blend-overlay filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-pink-300 rounded-full mix-blend-overlay filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <Card className="w-full max-w-2xl shadow-2xl rounded-3xl backdrop-blur-sm bg-white/95 relative z-10 border-0">
        <CardContent className="p-8 space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Sparkles className="w-8 h-8 text-indigo-600 animate-pulse" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Emotion Detector
              </h1>
              <Sparkles className="w-8 h-8 text-indigo-600 animate-pulse" />
            </div>
            <p className="text-gray-600 text-sm">Discover the emotions hidden in your words</p>
          </div>

          {/* Input Section */}
          <div className="space-y-4">
            <div className="relative">
              <Input
                type="text"
                placeholder="Share your thoughts, feelings, or a message..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                className="p-4 pr-12 border-2 border-gray-200 rounded-2xl focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all text-lg"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
              </div>
            </div>

            {/* Upload Section */}
            <div className="relative">
              <div
                onClick={handleImageUpload}
                className="flex items-center justify-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-2xl hover:border-indigo-400 hover:bg-indigo-50 transition-all cursor-pointer group"
              >
                <Upload className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transition-colors" />
                <span className="text-sm text-gray-500 group-hover:text-indigo-600 transition-colors font-medium">
                  Upload an image for emotion detection
                </span>
              </div>
              {imageMessage && (
                <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 animate-in fade-in slide-in-from-top-2 duration-300">
                  <p className="text-xs text-amber-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {imageMessage}
                  </p>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <Button
              onClick={handleSubmit}
              disabled={loading || !text}
              className="w-full py-6 rounded-2xl text-white font-semibold text-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Analyzing Emotions...</span>
                </>
              ) : (
                <>
                  <span>Detect Emotion</span>
                  <Send className="w-5 h-5" />
                </>
              )}
            </Button>

            {/* Result Display */}
            {result && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 text-center space-y-4 border-2 border-gray-200 shadow-inner">
                  <div className="flex justify-center animate-in zoom-in duration-500">
                    {getEmotionIcon(result)}
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-600 uppercase tracking-wider">Detected Emotion</p>
                    <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                      {result}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gray-300">
                    <p className="text-xs text-gray-500">
                      AI-powered emotion analysis based on your text
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="text-center pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-400">
              Powered by advanced AI • Privacy-focused • Real-time analysis
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}