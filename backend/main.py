from fastapi import FastAPI, UploadFile, File, Form, Depends
from fastapi.middleware.cors import CORSMiddleware
from textblob import TextBlob
import pandas as pd
import io
from sqlalchemy.orm import Session
from database import SessionLocal, Feedback, ManualInput, CSVAnalysis

# Database dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

app = FastAPI(title="Sentiment Analyzer API")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Root route
@app.get("/")
def home():
    return {"message": "Sentiment Analyzer Backend is running!"}


# ✅ 1️⃣ — Manual Text Sentiment + Save to DB
@app.post("/analyze-text/")
async def analyze_text(text: str = Form(...), db: Session = Depends(get_db)):
    blob = TextBlob(text)
    polarity = blob.sentiment.polarity

    sentiment = (
        "Positive" if polarity > 0 else
        "Negative" if polarity < 0 else
        "Neutral"
    )

    # Save to DB
    new_entry = ManualInput(
        text=text,
        sentiment=sentiment,
        confidence=abs(polarity) * 100
    )
    db.add(new_entry)
    db.commit()

    return {
        "text": text,
        "polarity": round(polarity, 3),
        "sentiment": sentiment
    }


# ✅ 2️⃣ — CSV Upload + Sentiment Analysis + Save Summary to DB
@app.post("/analyze-csv/")
async def analyze_csv(file: UploadFile = File(...), db: Session = Depends(get_db)):
    try:
        contents = await file.read()

        # Read CSV safely
        try:
            df = pd.read_csv(io.BytesIO(contents), encoding='utf-8')
        except UnicodeDecodeError:
            df = pd.read_csv(io.BytesIO(contents), encoding='latin1')

        if "Comment" not in df.columns:
            return {"error": "CSV must contain a 'Comment' column."}

        # Analyze
        df["Polarity"] = df["Comment"].apply(lambda x: TextBlob(str(x)).sentiment.polarity)
        df["Sentiment"] = df["Polarity"].apply(
            lambda p: "Positive" if p > 0 else "Negative" if p < 0 else "Neutral"
        )

        # Count summary
        positive = int((df["Sentiment"] == "Positive").sum())
        negative = int((df["Sentiment"] == "Negative").sum())
        neutral = int((df["Sentiment"] == "Neutral").sum())

        # Save summary to DB
        summary_entry = CSVAnalysis(
            filename=file.filename,
            positive=positive,
            negative=negative,
            neutral=neutral
        )
        db.add(summary_entry)
        db.commit()

        return {
            "rows": len(df),
            "summary": {
                "Positive": positive,
                "Negative": negative,
                "Neutral": neutral
            },
            "data": df.to_dict(orient="records"),
        }

    except Exception as e:
        return {"error": f"Failed to process file: {str(e)}"}


# ✅ 3️⃣ — Feedback Submission
@app.post("/submit-feedback/")
async def submit_feedback(message: str = Form(...), db: Session = Depends(get_db)):
    feedback = Feedback(message=message)
    db.add(feedback)
    db.commit()
    db.refresh(feedback)
    return {"status": "success", "feedback_id": feedback.id}


# ✅ 4️⃣ — (Optional) Get all feedback
@app.get("/feedback/")
def get_feedback(db: Session = Depends(get_db)):
    feedbacks = db.query(Feedback).order_by(Feedback.timestamp.desc()).all()
    return [{"id": f.id, "message": f.message, "timestamp": f.timestamp} for f in feedbacks]
