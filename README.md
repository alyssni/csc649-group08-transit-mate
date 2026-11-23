<h1 align="center">🚌 TransitMate Chatbot</h1>

<p align="center">
  <em>An LLM-based public transportation information chatbot providing travel guidance and assistance to passengers.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Course-CSC649-blue?style=for-the-badge" alt="Course"/>
  <img src="https://img.shields.io/badge/Domain-Public%20Transportation-green?style=for-the-badge" alt="Domain"/>
  <img src="https://img.shields.io/badge/Status-In%20Development-orange?style=for-the-badge" alt="Status"/>
</p>


<p align="center">
  <a href="#-about">About</a> •
  <a href="#-team">Team</a> •
  <a href="#-dataset">Dataset</a> •
  <a href="#-system-architecture">System Architecture</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-setup-and-running">Setup & Running</a> •
  <a href="#-testing-and-evaluation">Testing & Evaluation</a> •
  <a href="#-limitations">Limitations</a> •
</p>

---

## 📖 About

**TransitMate Chatbot** is an LLM-based public transportation information assistant designed to help passengers with:

- 🗺️ Route planning and travel guidance  
- 🕒 Schedule and timetable inquiries  
- 🎫 Ticketing and fare information  
- 🆘 General transit assistance  

---

## 👥 Team

<table align="center">
  <thead>
    <tr>
      <th>#</th>
      <th>Name</th>
      <th>Student ID</th>
      <th>GitHub</th>
      <th>Role</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>Nur Alyssa Hani binti Riduan</td>
      <td><code>2024800516</code></td>
      <td><a href="https://github.com/alyssni">@alyssni</a></td>
      <td>👑 Project Leader</td>
    </tr>
    <tr>
      <td>2</td>
      <td>Amira Adani binti Sabarudin</td>
      <td><code>2024666468</code></td>
      <td><a href="https://github.com/amiraadani">@amiraadani</a></td>
      <td>🎨 Frontend Developer</td>
    </tr>
    <tr>
      <td>3</td>
      <td>Nur Farhana binti Mazlan</td>
      <td><code>2024670206</code></td>
      <td><a href="https://github.com/nurfrhana">@nurfrhana</a></td>
      <td>⚙️ Backend / Model Integrator</td>
    </tr>
    <tr>
      <td>4</td>
      <td>Nur Izatul Ayu Najwa binti Ramdan</td>
      <td><code>2024410646</code></td>
      <td><a href="https://github.com/aynjwa">@aynjwa</a></td>
      <td>🧠 Domain Specialist</td>
    </tr>
  </tbody>
</table>

---


## 📊 Dataset

TransitMate Chatbot uses a custom Question-and-Answer (Q&A) dataset containing more than 40 questions and answers about public transportation, primarily covering LRT and MRT services in Selangor. The information is collected from relevant sources, with references recorded for verification.

The dataset is prepared using Google Sheets and will be exported as a CSV file for use in the chatbot and testing purposes. The questions cover:

- Route and travel guidance
- Schedules and timetables
- Ticketing and fare information
- General public transportation information
- Passenger assistance and common travel issues
- Out-of-scope questions

📁 Dataset Location: `data/dataset.csv`

📚 Data Sources: References and URLs are recorded alongside the collected information.

🗄️ Dataset Schema

| Column | Description |
|--------|-------------|
| **Question** | A question related to public transportation |
| **Answer** | The expected answer based on the collected information |
| **Source** | Reference or URL of the information source |

---

## 🏗️ System Architecture

The following diagram illustrates the planned workflow of TransitMate Chatbot, from receiving a user's question to generating and displaying a response.

```
           USER
            │
            ▼
 ┌─────────────────────┐
 │   Chat Interface    │
 │   HTML / CSS / JS   │
 └──────────┬──────────┘
            │
            ▼
 ┌─────────────────────┐      ┌─────────────────┐
 │ Request Processing  │◄────►│   Q&A Dataset   │
 └──────────┬──────────┘      │      (CSV)      │
            │                 └─────────────────┘
            ▼
 ┌─────────────────────┐
 │    Gemini API       │
 │   (LLM Response)    │
 └──────────┬──────────┘
            │
            ▼
 ┌─────────────────────┐
 │   Generated Answer  │
 └──────────┬──────────┘
            │
            ▼
      CHAT INTERFACE

```

The system is designed to receive public transportation-related questions through the web interface. Relevant information from the custom Q&A dataset will be used to support the response generation process through the Gemini API. The generated response will then be displayed to the user through the chatbot interface.

---

## 🛠️ Tech Stack

| Layer        | Technology            | Status    |
|--------------|-----------------------|-----------|
| **Frontend** | HTML, CSS, JavaScript | Confirmed |
| **Backend**  | TBD                   | TBD       |
| **LLM**      | Gemini API            | Confirmed |
| **Retrieval Method** | TBD           | TBD       |
| **Data**     | CSV                   | In progress |

---

## ⚙️ Setup & Running

TBD

---

## 🧪 Testing and Evaluation

The chatbot will be tested using questions from the custom Q&A dataset and additional sample queries related to public transportation.

Testing will assess the chatbot's ability to provide accurate, relevant and appropriate responses based on the collected transportation information.

The chatbot will also be tested using out-of-scope questions to evaluate its ability to handle queries beyond its intended coverage.

Testing methods, tools and evaluation criteria: TBD.

Test cases and testing scripts will be maintained in the tests/ directory.

Evaluation results: TBD

---

## ⚠️ Limitations

TBD

---


