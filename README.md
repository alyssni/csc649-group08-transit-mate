<h1 align="center">🚆 TransitMate Chatbot</h1>

<p align="center">
  <em>An LLM-based chatbot that helps passengers access information about the LRT Shah Alam Line (LRT3).</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Course-CSC649-blue?style=for-the-badge" alt="Course"/>
  <img src="https://img.shields.io/badge/Group-08-blue?style=for-the-badge" alt="Group"/>
  <img src="https://img.shields.io/badge/Domain-Public Transportation-green?style=for-the-badge" alt="Domain"/>
  <img src="https://img.shields.io/badge/Status-Completed-orange?style=for-the-badge" alt="Status"/>
</p>

<p align="center">
  <a href="#-about">About</a> •
  <a href="#-team">Team</a> •
  <a href="#-dataset">Dataset</a> •
  <a href="#%EF%B8%8F-system-architecture">Architecture</a> •
  <a href="#%EF%B8%8F-tech-stack">Tech Stack</a> •
  <a href="#-model-details">Model</a> •
  <a href="#%EF%B8%8F-setup--running">Setup</a> •
  <a href="#-testing-and-evaluation">Testing</a> •
  <a href="#-demonstration">Demo</a> •
  <a href="#%EF%B8%8F-limitations">Limitations</a> •
  <a href="#-future-improvements">Future Improvements</a> •
  <a href="#-genai-declaration">GenAI Declaration</a>
</p>

---

## 📖 About
**TransitMate Chatbot** is a domain-specific chatbot developed for course CSC649 (Special Topics in Computer Science). It integrates a custom Q&A dataset with the Google Gemini API to provide information about the **LRT Shah Alam Line (LRT3)** in Malaysia through an interactive web interface.

### Selected Domain and Scope
The project focuses exclusively on LRT3-related information, including:
- Routes, stations and interchange connections involving LRT3.
- Operating hours and general service information.
- Ticketing, fares and payment methods.
- Passenger facilities and common travel issues.

The intended users are students, daily commuters, first-time LRT3 passengers and visitors unfamiliar with the line. Questions unrelated to LRT3 are outside the chatbot's intended scope. The chatbot does not provide live service information.

### Scope Refinement
The project initially covered LRT and MRT services across Klang Valley. Following peer testing with other groups, the team decided to narrow the scope to LRT3 only to make the knowledge base more focused and manageable. The dataset, prompt instructions, interface and evaluation must reflect this revised scope.

### Problem Statement
Passengers may find it difficult to locate relevant transportation information across multiple sources. Conventional websites and FAQs may also be less convenient for users who ask questions using informal language, spelling mistakes or different question styles.

### Project Objectives
1. To develop a domain-specific chatbot that provides LRT3 information using a custom Q&A dataset and a large language model.
2. To provide a user-friendly interface that supports different languages, question styles and appropriate responses to users' emotions.
3. To evaluate the chatbot's accuracy, relevance, response behaviour and performance through structured testing.

### Main Features
- Web-based homepage and floating chatbot interface.
- Suggested questions for quick interactions.
- AI-generated answers supported by the custom dataset.
- Browser-based chat history using local storage.
- Loading indicators and error messages during API communication.
- Primary and fallback Gemini models for improved API reliability.

---

## 👥 Team
| No. | Name | GitHub | Role |
|---|---|---|---|
| 1 | Nur Alyssa Hani binti Riduan | [@alyssni](https://github.com/alyssni) | Project Leader |
| 2 | Amira Adani binti Sabarudin | [@amiraadani](https://github.com/amiraadani) | Frontend Developer |
| 3 | Nur Farhana binti Mazlan | [@nurfrhana](https://github.com/nurfrhana) | Backend Developer / Model Integrator |
| 4 | Nur Izatul Ayu Najwa binti Ramdan | [@aynjwa](https://github.com/aynjwa) | Domain Specialist |

Team collaboration is organised through GitHub Issues, feature branches, pull requests, teammate reviews and the GitHub Project Board.

---

## 📊 Dataset
TransitMate uses a custom Q&A dataset as its domain knowledge base. The dataset is prepared in Google Sheets and stored in CSV format for use by the backend.

| Attribute | Description |
|---|---|
| Domain | LRT Shah Alam Line (LRT3) |
| Dataset type | Custom Question-and-Answer (Q&A) dataset |
| Number of Q&A pairs | 38 |
| Dataset location | [`data/dataset.csv`](data/dataset.csv) |
| Data Sources | Rapid KL, MRT Corp and other relevant transportation sources. See [data_source.md](data/data_source.md) for full references. |

### Dataset Schema
| Column | Description |
|---|---|
| `Question` | A question related to LRT3 services. |
| `Answer` | The corresponding answer based on collected information. |

### Knowledge Integration
The backend uses **full dataset context injection**, where all Q&A pairs are included in Gemini's system instruction to support response generation.

---

## 🏗️ System Architecture
The system consists of a web frontend, a Python (Flask) backend, a custom LRT3 Q&A dataset and the Google Gemini API.

![TransitMate System Architecture](docs/system_architecture.svg)

### System Workflow
1. The user submits a question through the chatbot interface.
2. The frontend sends the question to the Flask backend via `POST /chat`.
3. The backend sends the question, system instructions and full dataset context to Gemini.
4. Gemini generates a response using the provided context.
5. The backend returns the response in JSON format.
6. The frontend displays the response and saves the chat history.
   
### Domain-Specific Prompt Engineering
The system prompt guides the chatbot to:
- Respond within the LRT3 domain.
- Answer based on the custom dataset.
- Understand English, Malay and mixed-language queries.
- Handle spelling mistakes and emotional expressions.
- Request clarification for ambiguous questions.
- Handle out-of-scope and nonsensical questions.

📄 [Domain Prompt Design](docs/domain_prompts.md)

---

## 🛠️ Tech Stack
| Component | Technology |
|-----------|------------|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python (Flask) |
| LLM | Google Gemini API |
| Knowledge Integration | Full dataset context injection |
| Dataset | CSV |
| Communication | REST API and JSON |
| Chat History | Browser localStorage |
| Testing | Python, Requests |
| Version Control | Git and GitHub |
| Deployment | Render |

---

## 🤖 Model Details
TransitMate uses the Google Gemini API for cloud-based LLM inference.

### Reasons for Model Selection
- Simple API integration.
- No powerful local hardware required.
- Supports natural-language understanding and generation.
- Suitable for lightweight chatbot applications.

### Model Configuration
| Configuration | Value |
|---------------|-------|
| Primary Model | `gemini-3.5-flash-lite` |
| Fallback Model | `gemini-3.1-flash-lite` |
| Integration Method | Cloud-based API |
| Temperature | Default |
| Top-p | Default |
| Maximum Output Tokens | Default |
| Fine-tuning | None |

### API Configuration
| Configuration | Value |
|---------------|-------|
| Request Timeout | 20 seconds |
| Maximum Attempts | 2 per model for server errors |
| Retry Delay | 1.5 seconds |

The fallback model is used when the primary model fails to generate a response. If both models fail, an error message is displayed to the user.

---

## ⚙️ Setup & Running
### Online Access
🌐 [Launch TransitMate Chatbot](https://csc649-group08-transit-mate.onrender.com)

### Prerequisites
- Python 3
- Git
- Web browser
- Internet connection
- Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

### Local Setup
| Step | Instructions | Command |
|------|--------------|---------|
| 1 | Clone the repository | `git clone https://github.com/alyssni/csc649-group08-transit-mate.git` |
| 2 | Navigate to the project directory | `cd csc649-group08-transit-mate` |
| 3 | Create a virtual environment (recommended) | `python -m venv .venv` |
| 4 | Activate the virtual environment | Windows: `.venv\Scripts\Activate.ps1` <br> macOS/Linux: `source .venv/bin/activate` |
| 5 | Install dependencies | `python -m pip install -r requirements.txt` |
| 6 | Create a `.env` file based on `.env.example` | `GEMINI_API_KEY=your-api-key-here` |
| 7 | Start the Flask backend (Terminal 1) | `python src/main.py` |
| 8 | Start the frontend (Terminal 2) | `python -m http.server 8000 --directory app` |
| 9 | Open the chatbot in your browser | [http://127.0.0.1:8000](http://127.0.0.1:8000) |

> Keep the backend running while using the frontend. Never commit the `.env` file or expose your API key.

## 🧪 Testing and Evaluation
Testing evaluates the chatbot's accuracy, relevance, response behaviour and performance within the LRT3 domain.

### Testing Methods
| Method | Description | Command |
|--------|-------------|---------|
| Dataset Validation | Checks dataset structure, minimum Q&A count, missing values, duplicates and malformed rows. | `python tests/test_dataset.py` |
| Chatbot API Testing | Tests chatbot responses, HTTP status, response times and API errors. | `python tests/test_chatbot.py` |
| Manual Evaluation | Compares generated responses with expected answers. | — |
| Peer Testing | Collects feedback from other groups to identify areas for improvement. | — |

> Ensure the backend is running before executing the chatbot API testing script.

### Testing Coverage
| Category | Description |
|----------|-------------|
| Direct Questions | Questions based on the custom dataset. |
| Paraphrased Questions | Questions with the same meaning but different wording. |
| Spelling Mistakes | Questions containing typos. |
| Bahasa Pasar | Informal Malay questions. |
| Mixed Language | Questions combining Malay and English. |
| Positive Emotions | Questions expressing excitement or happiness. |
| Negative Emotions | Questions expressing frustration or concern. |
| Ambiguous Questions | Questions requiring clarification. |
| Nonsensical Questions | Unrealistic or meaningless questions. |
| Out-of-Scope Questions | Questions unrelated to LRT3. |
| Real-Time Information | Requests for unavailable live transportation information. |

### Evaluation Criteria
| Score | Description |
|-------|-------------|
| 2 | Correct, relevant and appropriate response. |
| 1 | Partially correct or incomplete response. |
| 0 | Incorrect, misleading or inappropriate response. |

Appropriate refusals and clarification requests are considered correct when they match the expected behaviour. API errors are recorded separately.

### Testing Resources
| File | Description |
|------|-------------|
| [test_cases.csv](tests/test_cases.csv) | Test questions and expected answers. |
| [test_dataset.py](tests/test_dataset.py) | Dataset validation script. |
| [test_chatbot.py](tests/test_chatbot.py) | Automated API testing script. |
| [test_results.csv](tests/test_results.csv) | Recorded testing results. |
| [evaluation.md](docs/evaluation.md) | Evaluation methodology and findings. |

## 🎬 Demonstration
The demonstration showcases the chatbot interface, LRT3 enquiries, different question styles and out-of-scope handling.
- 🎥 [Demo Video](docs/transitmate_demo.mp4)
- 📑 [Presentation Slides](docs/transitmate_slides.pdf)

---

## ⚠️ Limitations
- **Limited domain coverage:** The chatbot only covers LRT3 services and does not support other public transportation services.
- **Limited knowledge base:** The chatbot may be unable to answer LRT3-related questions if the required information is not available in the custom dataset.
- **No real-time information:** The chatbot cannot provide live train arrival times, delays or service disruptions. Passengers must refer to station information displays or official transportation sources.
- **Possible inaccurate responses:** The chatbot may misunderstand questions or generate incorrect or incomplete answers due to limitations in the dataset and LLM.
- **Internet and API dependency:** The chatbot requires a stable internet connection and an available Gemini API to generate responses.

---

## 🚀 Future Improvements
- Expand and regularly update the custom LRT3 Q&A dataset.
- Widen the domain coverage to include other LRT lines, MRT, KTM and bus services across Malaysia.
- Integrate real-time transportation information, such as train arrival times, delays and service disruptions.
- Extend multilingual support beyond Malay and English to include Mandarin, Tamil, Iban, Bidayuh and other languages spoken by Malaysia's diverse communities.

---

## 🤖 GenAI Declaration
This project follows the FSKM GenAI guideline at **Tahap 3 — Kolaborasi Hibrid (31–60%)**.

| AI Tool | Purpose |
|---------|---------|
| Claude & ChatGPT | Assistance with documentation, coding, troubleshooting and testing. |
| Google Gemini API | Chatbot response generation. |

- 📄 [FSKM GenAI Declaration Alyssa](docs/genai_declaration_alyssa.pdf)
- 📄 [FSKM GenAI Declaration Amira](docs/genai_declaration_amira.pdf)
- 📄 [FSKM GenAI Declaration Ayu](docs/genai_declaration_ayu.pdf)
- 📄 [FSKM GenAI Declaration Farhana](docs/genai_declaration_farhana.pdf)

---

<p align="center">
  <strong>TransitMate Chatbot | Group 08 | CSC649 — Special Topics in Computer Science</strong><br/>
  Universiti Teknologi MARA (UiTM)
</p>
