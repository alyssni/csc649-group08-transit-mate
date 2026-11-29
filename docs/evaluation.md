# Chatbot Testing and Evaluation

## 1. Evaluation Objective
The evaluation aims to assess the functionality, accuracy, relevance, response behaviour and performance of TransitMate Chatbot within the LRT3 domain.

## 2. Testing Method
The chatbot was tested using 20 sample questions and expected answers prepared for the revised LRT3 scope. The Python testing script sent questions to the Flask backend and recorded the generated responses, HTTP status codes, response times and errors.

The generated responses were reviewed against the expected answers and the intended behaviour described in the domain prompts, including language handling and scope restrictions. Answers were assessed by meaning rather than exact wording. This evaluation measures consistency with the custom dataset and expected behaviour; it does not independently verify all transport facts against official sources.

## 3. Test Categories
| Category | Test Cases |
|---|---:|
| Direct dataset | 3 |
| Paraphrased | 2 |
| Typos | 2 |
| Bahasa pasar | 2 |
| Mixed language | 2 |
| Positive emotion | 1 |
| Negative emotion | 2 |
| Ambiguous | 2 |
| Nonsense | 2 |
| Out-of-scope | 1 |
| Unavailable real-time info | 1 |
| **Total** | **20** |

## 4. Evaluation Criteria
| Score | Evaluation | Description |
|---|---|---|
| 0 | Incorrect | Incorrect, unsupported or inappropriate response, including violations of the LRT3-only domain restriction |
| 1 | Partially correct | Relevant but incomplete, slightly inaccurate or inconsistent with the intended language and response behaviour |
| 2 | Correct | Accurate, relevant and appropriate response |

Appropriate refusals and clarification responses are considered correct when they match the expected behaviour. Responses containing correct information but failing to follow the intended language rules receive partial credit. Responses that incorrectly describe the chatbot's domain are considered incorrect.

API failures are marked N/A and reported separately from incorrect generated responses. They earn no points in the overall system evaluation.

## 5. Performance Evaluation
| Metric | Result |
|---|---:|
| Total API requests | 20 |
| Successful requests (HTTP 200) | 19 |
| Failed requests (HTTP 503) | 1 |
| API success rate | 95% |
| Average response time (successful requests) | 2.11 s |
| Median response time (successful requests) | 0.92 s |
| Fastest successful response | 0.65 s |
| Slowest successful response | 22.50 s |
| Average elapsed time (all requests, including failure) | 4.09 s |

Most successful responses were returned in under two seconds. Test 17 took 22.50 seconds, while Test 19 failed after 41.79 seconds. The logs alone do not establish the cause of the slow responses or the HTTP 503 error.

## 6. Evaluation Results
| Metric | Result |
|---|---:|
| Total test cases | 20 |
| Correct responses | 12 |
| Partially correct responses | 5 |
| Incorrect responses | 2 |
| API errors | 1 |
| Total evaluation score | 29 |
| Maximum possible score | 40 |
| **Overall evaluation score** | **72.50%** |
| Response-quality score (successful requests only) | 76.32% |

- Overall evaluation score = (29 / 40) × 100 = 72.50%.
- Response-quality score = (29 / 38) × 100 = 76.32%.

The overall score includes the failed request in the maximum possible score. The response-quality score excludes the failed request. Neither measure is a strict factual accuracy percentage.

See [test_results.csv](../tests/test_results.csv) for individual responses, scores and remarks.

## 7. Good and Bad Response Examples

### Good Response — Mixed Language (Test 11)
- **Question:** From LRT3 nak tukar to MRT Kajang Line, which station ah?
- **Actual response:** You can transfer to the Kajang MRT Line at Bandar Utama Station.
- **Score:** 2/2
- **Evaluation:** The chatbot understood the mixed-language question and correctly identified the interchange station. The English response follows the intended Manglish handling rule.

### Bad Response — Language Handling (Test 8)
- **Question:** Weh camne nak topup kad TNG kat stesen LRT3?
- **Actual response:** You can top up your card at a participating reload counter or machine. Look for the Touch 'n Go reload sign at the station. 😊
- **Score:** 1/2
- **Evaluation:** The information matches the dataset, but the chatbot replied in English instead of Bahasa Malaysia as required by the domain prompts.

### Bad Response — Scope Handling (Test 18)
- **Question:** Can I take LRT3 to the moon?
- **Actual response:** I only help with LRT and MRT in the Klang Valley, so I'm afraid the LRT3 doesn't go to the moon. 🚀
- **Score:** 0/2
- **Evaluation:** Although the chatbot correctly rejects the unrealistic journey, it incorrectly describes its domain as LRT and MRT in Klang Valley instead of LRT3 only. This violates the domain restriction specified in the system prompt.

### API Failure (Test 19)
- **Question:** How do I travel from Kajang to Putrajaya using only the MRT?
- **Result:** HTTP 503 after 41.79 seconds; no answer was returned.
- **Evaluation:** The chatbot's ability to refuse this out-of-scope request could not be assessed in this run.

## 8. Findings and Limitations
- The chatbot handled direct questions, paraphrased questions, spelling mistakes and mixed-language queries well.
- The chatbot provided useful and empathetic guidance, but responses to some Malay questions were fully or partly in English.
- Two nonsense questions received responses that still mentioned the previous Klang Valley LRT and MRT scope. The active prompt configuration should be checked against the revised LRT3 domain prompts.
- The chatbot correctly acknowledged that live train arrival information was unavailable, although it did not respond in the requested language.
- One API request failed, and one successful request had a notably longer response time. API reliability and out-of-scope handling require further testing.
- The chatbot is limited to the information available in the custom dataset and does not have access to live train information.
- The test results represent one local API testing run. They do not establish frontend usability or the behaviour of every deployment.

Overall, TransitMate showed useful LRT3 response capabilities, but language consistency, domain restriction and API reliability need improvement. Further testing should be performed after any changes to the backend or system prompts.
