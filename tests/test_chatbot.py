import csv
import time
import requests
from pathlib import Path

# File locations
TEST_FOLDER = Path(__file__).resolve().parent  # Get the folder where this Python file is located

TEST_CASES = TEST_FOLDER / "test_cases.csv"  # Path to the CSV file containing test questions
TEST_RESULTS = TEST_FOLDER / "test_results.csv"  # Path where test results will be saved

# Flask backend endpoint
API_URL = "http://127.0.0.1:5000/api/chat"  # URL of the chatbot API running locally on Flask


def run_tests():

    # Check whether the test cases file exists
    if not TEST_CASES.exists:  # Check if the test_cases.csv file exists
        print("ERROR: Test cases file not found.")
        return  # Stop the function if the file is missing

    # Read test questions
    with open(TEST_CASES, encoding="utf-8-sig", newline="") as file:
        reader = csv.DictReader(file)  # Read CSV rows as dictionaries using column headers
        test_cases = list(reader)  # Store all test cases in a list

    results = []  # Store the results of all test cases

    # Test each question
    for number, case in enumerate(test_cases, start=1):  # Loop through test cases and assign each a test number

        question = case["Question"]  # Get the question from the current test case
        expected = case["Expected Answer"]  # Get the expected chatbot answer
        category = case["Category"]  # Get the test category

        print(f"\nTest {number}: {question}")  # Display the test number and question

        actual_answer = ""  # Store the actual answer returned by the chatbot
        status = ""  # Store the HTTP status code returned by the API
        error = ""  # Store any error message that occurs during testing

        # Start measuring response time
        start_time = time.perf_counter()  # Record the starting time with a high-precision timer

        try:
            response = requests.post(
                API_URL,
                json={"question": question},  # Send the question to the Flask API as JSON
                timeout=60  # Stop waiting if the API takes more than 60 seconds
            )

            status = response.status_code  # Get the HTTP status code (e.g. 200 = successful request)

            if status == 200:  # Check if the API request was successful
                data = response.json()  # Convert the JSON response into a Python dictionary
                actual_answer = data.get("answer", "")  # Extract the chatbot answer; use empty string if missing

                if not actual_answer:  # Check if the chatbot returned an empty answer
                    error = "Empty chatbot response."

            else:
                error = f"HTTP error {status}"  # Record the error if the server returns a non-200 status code

        except requests.exceptions.Timeout:  # Handle requests that take longer than the timeout limit
            error = "Request timed out."

        except requests.exceptions.ConnectionError:  # Handle errors when the Flask server cannot be reached
            error = "Cannot connect to Flask backend."

        except requests.exceptions.RequestException as e:  # Catch other errors related to HTTP requests
            error = str(e)  # Store the error details as a string

        except (ValueError, AttributeError):  # Handle errors when parsing JSON or accessing response attributes
            error = "Invalid response format."

        # Calculate response time
        end_time = time.perf_counter()  # Record the ending time
        response_time = round(end_time - start_time, 2)  # Calculate elapsed time and round to 2 decimal places

        # Display results
        print("Expected:", expected)  # Display the answer that the chatbot is expected to return
        print("Actual:", actual_answer)  # Display the answer actually returned by the chatbot
        print("Status:", status)  # Display the HTTP status code
        print("Response time:", response_time, "seconds")  # Display how long the request took

        if error:  # Check if any error message was recorded
            print("Error:", error)  # Display the error if one occurred

        # Store testing results
        results.append({
            "Test ID": number,  # Store the test number
            "Category": category,  # Store the test category
            "Question": question,  # Store the test question
            "Expected Answer": expected,  # Store the expected answer for comparison
            "Actual Answer": actual_answer,  # Store the chatbot's actual response
            "HTTP Status": status,  # Store the HTTP status code
            "Response Time (s)": response_time,  # Store the response time in seconds
            "Error": error,  # Store any error encountered
            "Evaluation": "",  # Leave blank for manual evaluation later
            "Remarks": ""  # Leave blank for additional notes
        })

    # Export results to CSV
    with open(TEST_RESULTS, "w", encoding="utf-8", newline="") as file:

        columns = [
            "Test ID",
            "Category",
            "Question",
            "Expected Answer",
            "Actual Answer",
            "HTTP Status",
            "Response Time (s)",
            "Error",
            "Evaluation",
            "Remarks"
        ]  # Define the column names and their order in the output CSV

        writer = csv.DictWriter(file, fieldnames=columns)  # Create a CSV writer using the specified column names
        writer.writeheader()  # Write the column names as the first row
        writer.writerows(results)  # Write all test results into the CSV file

    print("\nTesting completed.")
    print("Total tests:", len(results))  # Display the total number of test cases executed
    print("Results saved to:", TEST_RESULTS)  # Display the path to the generated results file


if __name__ == "__main__":  # Check whether this file is being run directly
    run_tests()  # Start running the chatbot tests
