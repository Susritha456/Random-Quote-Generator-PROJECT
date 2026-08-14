const quotes = [
    {
        quote: "The best way to predict the future is to create it.",
        author: "Peter Drucker"
    },
    {
        quote: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        quote: "Success is not final, failure is not fatal.",
        author: "Winston Churchill"
    },
    {
        quote: "Do something today that your future self will thank you for.",
        author: "Unknown"
    },
    {
        quote: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    }
];

function generateQuote() {

    const quoteBox = document.getElementById("quoteBox");

    // Start fade-out animation
    quoteBox.classList.add("fade");

    setTimeout(function() {

        // Generate random number
        const randomIndex = Math.floor(Math.random() * quotes.length);

        // Display quote
        document.getElementById("quote").textContent =
            `"${quotes[randomIndex].quote}"`;

        // Display author
        document.getElementById("author").textContent =
            `— ${quotes[randomIndex].author}`;

        // Start fade-in animation
        quoteBox.classList.remove("fade");

    }, 300);
}


function copyQuote() {

    const quote = document.getElementById("quote").textContent;
    const author = document.getElementById("author").textContent;

    const textToCopy = `${quote} ${author}`;

    navigator.clipboard.writeText(textToCopy);

    document.getElementById("message").textContent =
        "Quote copied! 📋";

    setTimeout(function() {
        document.getElementById("message").textContent = "";
    }, 2000);
}