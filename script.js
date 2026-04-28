// Get DOM elements
const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const lengthValEl = document.getElementById('length-val');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateEl = document.getElementById('generate');
const clipboardEl = document.getElementById('clipboard');

// Character sets
const upperLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerLetters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

// Update length display when slider moves
lengthEl.addEventListener('input', (e) => {
    lengthValEl.innerText = e.target.value;
});

// Cryptographically secure random number generator
function getSecureRandomInt(max) {
    const randomBuffer = new Uint32Array(1);
    window.crypto.getRandomValues(randomBuffer);
    return randomBuffer[0] % max;
}

// Generate the password
function generatePassword() {
    let charset = "";
    let password = "";

    if (uppercaseEl.checked) charset += upperLetters;
    if (lowercaseEl.checked) charset += lowerLetters;
    if (numbersEl.checked) charset += numbers;
    if (symbolsEl.checked) charset += symbols;

    // If no checkboxes are selected
    if (charset === "") {
        return "Please select at least one option.";
    }

    const length = +lengthEl.value;

    for (let i = 0; i < length; i++) {
        const randomIndex = getSecureRandomInt(charset.length);
        password += charset[randomIndex];
    }

    return password;
}

// Event Listeners
generateEl.addEventListener('click', () => {
    resultEl.innerText = generatePassword();
});

clipboardEl.addEventListener('click', () => {
    const password = resultEl.innerText;
    if (!password || password === "Click generate..." || password === "Please select at least one option.") {
        return;
    }
    
    // Copy to clipboard
    navigator.clipboard.writeText(password).then(() => {
        const originalText = clipboardEl.innerText;
        clipboardEl.innerText = "Copied!";
        setTimeout(() => clipboardEl.innerText = originalText, 2000);
    });
});