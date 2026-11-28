import os
import csv
import time
from dotenv import load_dotenv
from flask import Flask, request, jsonify
from flask_cors import CORS
from google import genai
from google.genai import types, errors

load_dotenv()

MODEL = "gemini-3.5-flash-lite"
FALLBACK_MODEL = "gemini-3.1-flash-lite"

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY"),
    http_options=types.HttpOptions(timeout=20000),
)

# ---- Load the Q&A dataset (approach A: put everything in the prompt) ----
def load_qa(path="data/dataset.csv"):
    with open(path, encoding="utf-8-sig", newline="") as f:
        reader = csv.reader(f)
        next(reader)  # skip the header row
        return [
            (row[0].strip(), row[1].strip())
            for row in reader
            if len(row) >= 2 and row[0].strip() and row[1].strip()
        ]

QA_PAIRS = load_qa()
QA_TEXT = "\n\n".join(f"Q: {q}\nA: {a}" for q, a in QA_PAIRS)

SYSTEM_INSTRUCTION = f"""You are TransitMate, a helpful public transport assistant.
Answer using ONLY the Q&A information below. If the answer is not in it,
say you don't have that information and suggest checking an official source.
Keep answers short and clear. Reply in the same language as the user.
Use plain text only. Do not use Markdown, asterisks, or headings.

=== TRANSITMATE Q&A ===
{QA_TEXT}
"""

app = Flask(__name__)
CORS(app)  # lets a browser-based frontend call this API

def ask_gemini(model, message):
    response = client.models.generate_content(
        model=model,
        contents=message,
        config=types.GenerateContentConfig(system_instruction=SYSTEM_INSTRUCTION),
    )
    return response.text

@app.get("/")
def root():
    return jsonify({"status": "TransitMate API is running", "qa_loaded": len(QA_PAIRS)})

@app.post("/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = (data.get("message") or "").strip()
    if not message:
        return jsonify({"detail": "Field 'message' is required."}), 400

    for model in (MODEL, FALLBACK_MODEL):
        for attempt in range(2):
            try:
                return jsonify({"reply": ask_gemini(model, message)})
            except errors.ServerError:
                time.sleep(1.5)
            except Exception as e:
                print(f"{model} failed: {e}")
                break

    return jsonify({"detail": "The AI service is busy right now. Please try again in a moment."}), 503

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
