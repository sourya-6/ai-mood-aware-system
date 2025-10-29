import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

export default function AssistantPanel({ onMoodDetected }) {
  const [text, setText] = useState('');
  const [mood, setMood] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [useWebcam, setUseWebcam] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // 🔹 Enable webcam when user toggles
  useEffect(() => {
    let stream;
    if (useWebcam && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices
        .getUserMedia({ video: true })
        .then((s) => {
          stream = s;
          if (videoRef.current) videoRef.current.srcObject = stream;
        })
        .catch((err) => {
          console.error('webcam error', err);
          setUseWebcam(false);
          alert('Cannot access webcam');
        });
    }
    return () => {
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
    };
  }, [useWebcam]);

  // 🔹 Capture frame from webcam as base64
  async function captureImageBase64() {
    if (!videoRef.current) return null;
    const video = videoRef.current;
    const w = video.videoWidth || 320;
    const h = video.videoHeight || 240;
    const canvas = canvasRef.current || document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, w, h);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
    return dataUrl.split(',')[1]; // base64 part only
  }

  // 🔹 Send text/image to FastAPI for analysis
  async function getSuggestions() {
    setLoading(true);
    try {
      let imageBase64 = null;
      if (useWebcam) {
        imageBase64 = await captureImageBase64();
      }

      // 🔸 Ensure backend URL matches your FastAPI port
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/analyze`,
        {
          sampleText: text,
          imageBase64,
        },
        { timeout: 20000 }
      );

      if (res.data) {
        setMood(res.data.mood);
        setSuggestions(res.data.suggestions || []);
        if (onMoodDetected) onMoodDetected(res.data.mood); // ✅ update parent
      } else {
        alert('No response from AI service');
      }
    } catch (err) {
      console.error('Error fetching mood:', err);
      alert('Failed to get suggestions. Check backend connection.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">AI Assistant</h3>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Describe how you're feeling or what you're looking for..."
        className="w-full p-2 border rounded mb-2 text-sm"
      />

      <div className="mb-3 flex items-center gap-2">
        <button
          onClick={getSuggestions}
          disabled={loading}
          className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          {loading ? 'Analyzing...' : 'Get Suggestions'}
        </button>

        <label className="text-sm flex items-center gap-1">
          <input
            type="checkbox"
            checked={useWebcam}
            onChange={(e) => setUseWebcam(e.target.checked)}
          />
          Use webcam (optional)
        </label>
      </div>

      {useWebcam && (
        <div className="mb-2">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full rounded shadow"
            style={{ maxHeight: 180 }}
          />
          <canvas ref={canvasRef} style={{ display: 'none' }} />
        </div>
      )}

      {mood && (
        <div className="mt-4">
          <div className="text-sm text-gray-600">
            Detected mood: <strong>{mood}</strong>
          </div>
          <ul className="mt-2 list-disc list-inside text-sm">
            {suggestions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
