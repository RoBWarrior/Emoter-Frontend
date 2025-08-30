"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, Send } from "lucide-react";

export default function EmotionDetector() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageMessage, setImageMessage] = useState(null);

  const handleSubmit = async () => {
    if (!text) return;
    setLoading(true);

    try {
      // Call your Next.js API route instead of localhost:5000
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
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-indigo-600 p-6">
      <Card className="w-full max-w-lg shadow-2xl rounded-2xl">
        <CardContent className="p-6 space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl font-bold text-center text-gray-800"
          >
            🎭 Emotion Detector
          </motion.h1>

          <div className="space-y-4">
            <Input
              type="text"
              placeholder="Type something..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="p-3 border rounded-xl"
            />

            <div>
              <label
                className="flex items-center gap-2 cursor-pointer"
                onClick={handleImageUpload}
              >
                <Upload className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-600">Upload an image</span>
              </label>
              {imageMessage && (
                <p className="text-xs text-red-500 mt-2">{imageMessage}</p>
              )}
            </div>

            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full py-3 rounded-xl text-white font-semibold bg-indigo-600 hover:bg-indigo-700 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? "Detecting..." : "Detect Emotion"}
              {!loading && <Send className="w-4 h-4" />}
            </Button>

            {result && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="p-4 rounded-xl bg-gray-100 text-center"
              >
                <p className="text-lg font-medium">Detected Emotion:</p>
                <p className="text-2xl font-bold text-indigo-700">{result}</p>
              </motion.div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
