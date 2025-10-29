from fastapi import FastAPI
from pydantic import BaseModel
from typing import Optional
from transformers import pipeline
from fastapi.middleware.cors import CORSMiddleware

# Load pre-trained model once
sentiment_model = pipeline("sentiment-analysis")

def text_mood_analyzer(text: str):
    if not text.strip():
        return 'neutral'
    result = sentiment_model(text[:512])[0]  # limit to 512 tokens
    label = result['label'].lower()

    if 'positive' in label:
        return 'happy'
    elif 'negative' in label:
        return 'sad'
    else:
        return 'neutral'

class AnalyzeReq(BaseModel):
    sampleText: Optional[str] = None
    imageBase64: Optional[str] = None

app = FastAPI()

origins = [
    "http://localhost:5173",  # your React dev server
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post('/analyze')
async def analyze(req: AnalyzeReq):
    sample_text = req.sampleText or ''
    mood = text_mood_analyzer(sample_text)

    suggestions = []
    layoutPrompt = ''

    if mood == 'happy':
        suggestions.append('Show bold vibrant product cards and highlight deals. Use engaging copy.')
        layoutPrompt = 'A vibrant, colorful e-commerce homepage with large product images, bold CTAs, upbeat tone.'
    elif mood == 'sad':
        suggestions.append('Use calm visuals, soft colors, empathetic messaging, show comfort products.')
        layoutPrompt = 'A calm, minimal homepage with soft colors, soothing hero image, focus on comfort products.'
    elif mood == 'angry':
        suggestions.append('Keep layout simple, display quick support and clear returns policy. Reduce noisy animations.')
        layoutPrompt = 'A clean, professional homepage with clear support CTA and minimal distractions.'
    elif mood == 'tired':
        suggestions.append('Show simplified product lists, reduce cognitive load, prioritize Buy buttons.')
        layoutPrompt = 'A simple, low-text homepage optimized for quick decisions and large, clear buttons.'
    else:
        suggestions.append('Show popular products and personalized categories based on referral.')
        layoutPrompt = 'A modern homepage with curated product sections and prominent search bar.'

    return {'mood': mood, 'suggestions': suggestions, 'layoutPrompt': layoutPrompt}
