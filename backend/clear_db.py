from database import SessionLocal, Feedback, ManualInput, CSVAnalysis
db = SessionLocal()
db.query(Feedback).delete()
db.query(ManualInput).delete()
db.query(CSVAnalysis).delete()
db.commit()
db.close()
print("All the data deleted from Feedback, MAnualInput and CSV amalysis tables.")