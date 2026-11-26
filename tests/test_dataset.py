import csv # Allow python to read CSV files
from pathlib import Path # Helps locate files / folders

# Locate the dataset
ROOT = Path(__file__).resolve().parents[1]  # Get the project's root folder (go up 2 levels from this file)
DATASET = ROOT / "data" / "dataset.csv"  # Build the path to dataset.csv inside the data folder


def validate_dataset():
    errors = []  # Store all validation errors found in the dataset
    questions = set()  # Store questions to check for duplicates

    # Check whether the dataset exists
    if not DATASET.exists():
        print("ERROR: Dataset file not found.")
        return False  # Stop the validation if the file does not exist

    # Read the CSV file
    with open(DATASET, encoding="utf-8-sig", newline="") as file:
        reader = csv.DictReader(file)  # Read CSV rows as dictionaries using column names as keys

        # Check required columns
        if not {"Question", "Answer"}.issubset(
            reader.fieldnames or []
        ):  # Check if both required column names exist
            print("ERROR: Missing required columns.")
            return False  # Stop if either required column is missing

        rows = list(reader)  # Convert all CSV rows into a list so we can check them later

    # Check minimum number of Q&A pairs
    if len(rows) < 30:  # Count the rows and check if there are at least 30 pairs
        errors.append("Dataset must contain at least 30 Q&A pairs.")

    # Check every question and answer
    for number, row in enumerate(rows, start=2):  # Start from row 2 because row 1 is the CSV header

        question = (row.get("Question") or "").strip()  # Get the question and remove extra spaces
        answer = (row.get("Answer") or "").strip()  # Get the answer and remove extra spaces

        if not question:  # Check if the question is empty
            errors.append(f"Row {number}: Missing question.")

        if not answer:  # Check if the answer is empty
            errors.append(f"Row {number}: Missing answer.")

        # Check duplicate questions
        normalised = question.lower()  # Convert to lowercase so uppercase/lowercase differences are ignored

        if normalised in questions:  # Check if this question already exists in the set
            errors.append(f"Row {number}: Duplicate question.")

        questions.add(normalised)  # Add the question to the set for checking future duplicates

        # Check unexpected CSV fields
        if None in row:  # None is the key used when a row contains extra values without column names
            errors.append(f"Row {number}: Extra CSV fields.")

    # Display validation results
    print("Total Q&A pairs:", len(rows))  # Display the total number of rows in the dataset

    if errors:  # Check whether any validation errors were collected

        print("\nDataset validation failed.")

        for error in errors:  # Loop through each error and display it
            print("ERROR:", error)

        return False  # Return False because the dataset failed validation

    print("Dataset validation passed.")
    return True  # Return True because the dataset passed all checks


if __name__ == "__main__":  # Check if this file is being run directly, not imported by another file
    if not validate_dataset():  # Run the validation function and check its result
        raise SystemExit(1)  # Exit the program with error code 1 if validation fails
