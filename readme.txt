BASIC PHISHING URL DETECTOR

1. Project Overview

The Basic Phishing URL Detector is a simple web-based application developed to identify common warning signs in website URLs.

The application allows users to enter a URL and analyse it using JavaScript. It checks for suspicious patterns and displays the analysis result along with a risk level.

This project is developed as part of the DHARA Cyber Security Internship Programme – Assignment 02.

2. Technologies Used

* HTML – To create the webpage structure.
* CSS – To design and style the webpage.
* JavaScript – To analyse URLs and identify suspicious patterns.
* Python – To run the application.
* Flask – To connect the Python backend with the HTML webpage.

3. Project Structure

url_detector/

app.py
README.txt

templates/
    index.html

static/
    style.css
    script.js

screenshots/
    

4. Features

The application checks the following URL warning signs:

1. @ Symbol Detection:
   Checks whether the URL contains the @ symbol.

2. URL Length Detection:
   Identifies URLs longer than 100 characters.

3. Suspicious Keyword Detection:
   Checks for the following words:
   
   - login
   - verify
   - free-prize

4. IP Address Detection:
   Identifies IPv4 addresses used instead of domain names.

5. Risk Classification:
   Displays one of three risk levels based on the number of warning signs:
   
   - Low Risk – No warning signs detected.
   - Medium Risk – One warning sign detected.
   - High Risk – Two or more warning signs detected.

5. Requirements

* Python 3.12 or compatible Python version.
* Flask framework.
* Web browser such as Google Chrome.
* Visual Studio Code (recommended).

6. Installation Instructions

Step 1: Install Python.

Step 2: Open the project folder in Visual Studio Code.

Step 3: Open the terminal.

Step 4: Install Flask using the command:

pip install flask

7. How to Run the Project

Step 1: Open the project folder in Visual Studio Code.

Step 2: Open the terminal inside the project folder.

Step 3: Run the following command:

python app.py

Step 4: Wait until the Flask development server starts.

Step 5: Open the following address in a web browser:

http://127.0.0.1:5000

Step 6: Enter a sample website URL in the input box.

Step 7: Click the Analyse URL button.

Step 8: View the detected warning signs and risk level.

8. Testing

The following sample URLs can be used to test the application.

Test 1:
Input: https://www.google.com
Expected Result: No listed warning signs found.
Risk Level: Low Risk.

Test 2:
Input: https://example.com/login
Expected Result: Potentially suspicious.
Risk Level: Medium Risk.

Test 3:
Input: https://example.com/login/verify
Expected Result: Potentially suspicious.
Risk Level: High Risk.

Test 4:
Input: http://192.0.2.1/login
Expected Result: Potentially suspicious.
Risk Level: High Risk.

9. Limitations

* The application checks only predefined URL warning signs.
* It does not use a real-time phishing database.
* It does not guarantee whether a website is safe or malicious.
* Risk levels are based on the number of detected warning signs and are not actual phishing probabilities.
* The current IP address check supports IPv4 addresses.

10. Conclusion

The Basic Phishing URL Detector provides a simple way to understand and identify common suspicious URL patterns.

It demonstrates the use of HTML, CSS, JavaScript and Flask in developing a basic web application. The project also helps users understand the importance of checking website links before clicking them.

Note: This application is intended for educational purposes only. Use sample URLs for testing. Do not enter passwords or personal information.