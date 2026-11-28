1) Review the available LLM integration options in the project brief.

- There were 2 types of LLM integrations which are local model integration and cloud API integration.
    Local Model Integration consist of:
        - Ollama
        - HuggingFace Inference
    Cloud API consist of:
        - Google Gemini API
        - Groq API
        - Cohere API
        - DeepSeek API
        - OpenAI API

2) Evaluate suitable LLM models or API providers.

Options:                    Cost:                   Notes:

Ollama                      Free                    Runs Llama, Mistral, Phi on a laptop; no internet needed
Google Gemini API           Free tier               Flash models free for developers, with rate limits
Groq API                    Free tier               Very fast; open models such as Llama
Hugging Face Inference      Limited free            Small models; can be slow
OpenAI API                  Paid only               Needs a payment method; no free credits
Cohere API                  Some free tokens        Limited but available
DeepSeek API                Very cheap              Almost free (USD $0.14 per 1M tokens)

3) Select the LLM integration method.

- The selected LLM integration method is Cloud API integration to use the Google Gemini API model. This is because the free tier suits a student project, no need for a powerful local hardware, the Software Development Kit (SDK) is simple, and the cloud approach is easy to share and deploy across the group.

4) Discuss the retrieval approach for the custom Q&A dataset.

- The Q&A dataset is stored in data/dataset.csv (currently 35 question-and-answer pairs). When the backend starts, it loads the CSV and places every pair into the Gemini system instruction. Each user question is then sent to Gemini together with the full dataset as context.

Reasons:
- The dataset is small, so it fits easily in the model's context window.
- It is simple to implement, test and explain.
- The instruction tells Gemini to answer only from the dataset and to say when it does not have the information, which reduces made-up answers.

5) Coordinate with the Frontend Developer on the integration method.

- Integration method: REST API.
The frontend (app/index.html, script.js) is plain HTML and JavaScript. It sends the user's message to the Flask backend with fetch(), and displays the returned reply.

Endpoint: POST http://127.0.0.1:5000/chat
Request body: {"message": "user text"}
Success response: {"reply": "bot text"}
Errors: 400 if the message is empty, 503 if the AI service is busy

- CORS is enabled on the backend, so the browser can call it.
The original keyword-based answers in script.js remain as a fallback if the backend is unreachable.

6) Identify the required Python packages and dependencies.

- Python Version: Python 3.13.11
- Python Packages Used:
flask           Backend web framework
flask-cors      Allows the browser frontend to call the API
google-genai	Official Gemini API client
python-dotenv	Loads the API key from the .env file

Dependencies are listed in requirements.txt.
The Gemini API key is stored in .env, which is excluded from Git through .gitignore.

7) Document the selected technologies and reasons for selection.

- Component >> Choice >> Reason
- LLM provider >> Google Gemini API >> Cloud-hosted, free tier available, simple Python SDK, no GPU needed
- Model >> gemini-3.5-flash-lite >> Recommended by lecturer, fast and low cost, newest Flash-Lite available
- Integration method >> Cloud API >> Backend calls Gemini over HTTPS with an API key, with no model hosting or training
- Backend framework	Flask >> Simple, works well with a plain HTML/JS frontend
- Retrieval approach >> Full dataset in the system instruction >> Small dataset, simple, no extra infrastructure
- Frontend >> HTML, CSS, JavaScript >> Built by the frontend developer, connects through fetch() to POST /chat
- Tools >> VS Code, Git/GitHub, Python virtual environment >> Team collaboration and dependency isolation
