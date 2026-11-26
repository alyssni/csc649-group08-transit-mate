# Chatbot Testing and Evaluation

## 1. Evaluation Objective
The evaluation aims to assess the functionality, accuracy, relevance and response performance of TransitMate Chatbot.

## 2. Testing Method
The chatbot is tested using sample questions and expected answers prepared by the Domain Specialist.
The Python testing script sends questions to the Flask backend and records the generated responses, HTTP status codes, response times and errors.
The generated responses are manually reviewed to determine their factual accuracy and relevance.

## 3. Test Categories
- Direct dataset questions
- Paraphrased questions
- Ambiguous questions
- Out-of-scope questions
- Questions requiring unavailable or real-time information

## 4. Evaluation Criteria
| Score | Evaluation | Description |
|---|---|---|
| 0 | Incorrect | Incorrect, unsupported or inappropriate response |
| 1 | Partially correct | Relevant but incomplete or slightly inaccurate response |
| 2 | Correct | Accurate, relevant and appropriate response |

Appropriate refusals and clarification responses are considered correct when they match the expected behaviour.

## 5. Performance Evaluation
The following measurements will be recorded:
- Total number of test questions
- Number of correct responses
- Number of partially correct responses
- Number of incorrect responses
- Average response time
- Request failures and errors

## 6. Evaluation Results
Pending backend integration and chatbot testing.

## 7. Good and Bad Response Examples

Pending chatbot testing.

## 8. Findings and Limitations

Pending evaluation.
