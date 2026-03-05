from database import SessionLocal, Feedback, ManualInput, CSVAnalysis

# Create DB session
db = SessionLocal()

print("\n=> FEEDBACK TABLE:")
feedbacks = db.query(Feedback).all()
if feedbacks:
    for f in feedbacks:
        print(f"ID: {f.id}, Message: {f.message}, Timestamp: {f.timestamp}")
else:
    print("No feedback data found.")

print("\n=> MANUAL INPUTS:")
manuals = db.query(ManualInput).all()
if manuals:
    for m in manuals:
        print(f"ID: {m.id}, Text: {m.text}, Sentiment: {m.sentiment}, Confidence: {m.confidence}, Time: {m.timestamp}")
else:
    print("No manual inputs found.")

print("\n=> CSV ANALYSIS:")
csvs = db.query(CSVAnalysis).all()
if csvs:
    for c in csvs:
        print(f"ID: {c.id}, File: {c.filename}, +: {c.positive}, -: {c.negative}, 0: {c.neutral}, Time: {c.timestamp}")
else:
    print("No CSV analysis records found.")

db.close()
