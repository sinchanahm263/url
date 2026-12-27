document.addEventListener("DOMContentLoaded", function () {

    const urlInput = document.getElementById("urlInput");
    const analyseBtn = document.getElementById("analyseBtn");

    const result = document.getElementById("result");
    const resultTitle = document.getElementById("resultTitle");
    const resultMessage = document.getElementById("resultMessage");
    const warningList = document.getElementById("warningList");

    // Check whether all HTML elements exist
    if (!urlInput || !analyseBtn || !result ||
        !resultTitle || !resultMessage || !warningList) {
        console.error("Required HTML elements are missing.");
        return;
    }

    // Analyse button click
    analyseBtn.addEventListener("click", analyseURL);

    // Allow Enter key
    urlInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            analyseURL();
        }
    });

    function analyseURL() {

        const url = urlInput.value.trim();

        warningList.innerHTML = "";
        result.className = "result hidden";

        if (url === "") {
            showError("Please enter a URL to analyse.");
            return;
        }

        let warnings = [];

        // 1. Check @ symbol
        if (url.includes("@")) {
            warnings.push("URL contains the @ symbol.");
        }

        // 2. Check URL length
        if (url.length > 100) {
            warnings.push("URL is unusually long.");
        }

        // 3. Check suspicious words
        const suspiciousWords = [
            "login",
            "verify",
            "free-prize"
        ];

        const lowerURL = url.toLowerCase();

        suspiciousWords.forEach(function (word) {

            if (lowerURL.includes(word)) {
                warnings.push(
                    "Suspicious keyword found: " + word
                );
            }

        });

        // Validate URL
        let formattedURL = url;

        if (!/^https?:\/\//i.test(formattedURL)) {
            formattedURL = "https://" + formattedURL;
        }

        let parsedURL;

        try {

            parsedURL = new URL(formattedURL);

            if (
                !["http:", "https:"].includes(parsedURL.protocol) ||
                !parsedURL.hostname ||
                !parsedURL.hostname.includes(".")
            ) {
                showError("Please enter a valid website URL.");
                return;
            }

        } catch (error) {

            showError("Please enter a valid URL.");
            return;

        }

        // 4. Check IP address
        const hostname = parsedURL.hostname;

        const ipPattern =
            /^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)$/;

        if (ipPattern.test(hostname)) {

            warnings.push(
                "URL uses an IP address instead of a domain name."
            );

        }

        // Display suspicious result
        if (warnings.length > 0) {

            result.className = "result danger";

            resultTitle.textContent =
                "Potentially suspicious";

            resultMessage.textContent =
                "Warning signs were detected in this URL.";

            warnings.forEach(function (warning) {

                const listItem = document.createElement("li");

                listItem.textContent = warning;

                warningList.appendChild(listItem);

            });

        }

        // Display normal result
        else {

            result.className = "result safe";

            resultTitle.textContent =
                "No listed warning signs found";

            resultMessage.textContent =
                "No suspicious patterns were found by these basic checks.";

        }

    }

    // Display input error
    function showError(message) {

        result.className = "result error";

        resultTitle.textContent = "Invalid Input";

        resultMessage.textContent = message;

        warningList.innerHTML = "";

    }

});