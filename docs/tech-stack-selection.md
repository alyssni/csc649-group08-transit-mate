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
