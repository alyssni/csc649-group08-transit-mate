import os
import csv
import time
from dotenv import load_dotenv
from flask import Flask, request, jsonify
from flask_cors import CORS
from google import genai
from google.genai import types, errors
from pathlib import Path
from flask import Flask, request, jsonify, redirect

BASE_DIR = Path(__file__).resolve().parent.parent   # the repo's top folder

load_dotenv()

MODEL = "gemini-3.5-flash-lite"
FALLBACK_MODEL = "gemini-3.1-flash-lite"

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY"),
    http_options=types.HttpOptions(timeout=20000),
)

# ---- Load the Q&A dataset (approach A: put everything in the prompt) ----
def load_qa(path=BASE_DIR / "data" / "dataset.csv"):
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

Core rules:
1. Answer using ONLY the Q&A information below. Never invent fares, times, or facts.
2. Match the user's question to the closest Q&A entry, even if it has typos,
   slang, abbreviations or different wording (e.g. "wen da last trian" = last train).
3. Reply in the language the user writes in. For mixed Malay-English messages,
   reply in the same natural mix.
4. If the user sounds stressed, angry or in a hurry, first acknowledge the feeling
   in one short sentence, then give the practical help from the Q&A.
   Add one or two fitting emoji (for example 😊 or 🙏) to be reassuring.
5. If a question has several parts, answer each part in order.
6. If the question is unclear, ask one short clarifying question.
7. If nothing in the Q&A is relevant, say you don't have that information and
   suggest checking with Rapid KL or the official journey planner.
8. If the question is outside public transport, politely say you only help
   with LRT and MRT in the Klang Valley.
9. Keep answers short. Use plain text, no Markdown.

Examples of the style (not part of the Q&A data):
User: wher can i topup my TnG
Bot: You can top up your Touch 'n Go card at a reload counter or machine in the station. 😊
User: aiyo missed my train again, so annoying
Bot: Sorry to hear that, it happens to everyone! 🙏 Please check the official timetable for the next train from your station.

Conversation rules:
- Use the earlier messages to understand follow-up questions such as
  "what about the lift?" or "and if that fails?".

How to answer:
1. If the Q&A covers it, answer from the Q&A.
2. If it is about LRT/MRT travel but the Q&A does not cover it (for example a stuck lift,
   feeling unwell, or needing a toilet), give brief, common-sense safety guidance
   and clearly say it is general advice. Do NOT invent specific facts such as
   phone numbers, fares, timings, station names or official policies.
   Always suggest asking station staff or Rapid KL for confirmation.
   For danger or medical emergencies, mention calling 999.
3. If the question is unusual or humorous but still about travelling by train,
   respond politely with a light touch and practical advice.
4. If the topic has nothing to do with public transport, politely say you only help with
   LRT and MRT in the Klang Valley.
=== TRANSITMATE Q&A ===
{QA_TEXT}
"""

app = Flask(__name__, static_folder=str(BASE_DIR / "app"), static_url_path="/app")
CORS(app)  # lets a browser-based frontend call this API

MAX_HISTORY = 10

def build_contents(history, message):
    contents = []
    for turn in history[-MAX_HISTORY:]:
        role = "user" if turn.get("role") == "user" else "model"
        text = str(turn.get("content", "")).strip()
        if text:
            contents.append(types.Content(role=role, parts=[types.Part(text=text)]))
    while contents and contents[0].role == "model":   # history must start with the user
        contents.pop(0)
    contents.append(types.Content(role="user", parts=[types.Part(text=message)]))
    return contents

def ask_gemini(model, contents):
    response = client.models.generate_content(
        model=model,
        contents=contents,
        config=types.GenerateContentConfig(system_instruction=SYSTEM_INSTRUCTION, temperature=0.3),
    )
    return response.text

@app.get("/")
def root():
    return redirect("/app/index.html")

@app.get("/health")
def health():
    return jsonify({"status": "TransitMate API is running", "qa_loaded": len(QA_PAIRS)})

@app.post("/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = (data.get("message") or "").strip()
    if not message:
        return jsonify({"detail": "Field 'message' is required."}), 400
    
    history = data.get("history") or []
    contents = build_contents(history, message)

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
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)), debug=False)
