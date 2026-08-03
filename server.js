const express = require("express");
const { exec } = require("child_process");

const app = express();

const SECRET = process.env.SECRET || "12345"; // Set SECRET via environment in production

function checkKey(req, res, next) {
    if (req.query.key !== SECRET) {
        return res.status(401).send("Unauthorized");
    }
    next();
}

// Open Notepad
app.get("/notepad", checkKey, (req, res) => {
    exec("notepad");
    res.send("Opened Notepad");
});


// Open Google
app.get("/google", checkKey, (req, res) => {
    exec('start "" "https://www.google.com"');
    res.send("Opened Google");
});

// Open YouTube
app.get("/youtube", checkKey, (req, res) => {
    exec('start "" "https://www.youtube.com"');
    res.send("Opened YouTube");
});

// Open GitHub
app.get("/github", checkKey, (req, res) => {
    exec('start "" "https://github.com"');
    res.send("Opened GitHub");
});

// Open ChatGPT
app.get("/chatgpt", checkKey, (req, res) => {
    exec('start "" "https://chatgpt.com"');
    res.send("Opened ChatGPT");
});

// Google Search
app.get("/search", checkKey, (req, res) => {
    const query = encodeURIComponent(req.query.q || "");
    exec(`start "" "https://www.google.com/search?q=${query}"`);
    res.send(`Searching Google for: ${req.query.q}`);
});

// YouTube Search
app.get("/ytsearch", checkKey, (req, res) => {
    const query = encodeURIComponent(req.query.q || "");
    exec(`start "" "https://www.youtube.com/results?search_query=${query}"`);
    res.send(`Searching YouTube for: ${req.query.q}`);
});

// Open Calculator
app.get("/calc", checkKey, (req, res) => {
    exec("calc");
    res.send("Opened Calculator");
});

// Open Chrome
app.get("/chrome", checkKey, (req, res) => {
    exec("start chrome");
    res.send("Opened Chrome");
});

// Open VS Code
app.get("/vscode", checkKey, (req, res) => {
    exec("code");
    res.send("Opened VS Code");
});

// Open File Explorer
app.get("/explorer", checkKey, (req, res) => {
    exec("explorer");
    res.send("Opened File Explorer");
});

// Lock Laptop
app.get("/lock", checkKey, (req, res) => {
    exec("rundll32.exe user32.dll,LockWorkStation");
    res.send("Laptop Locked");
});

// Restart Laptop
app.get("/restart", checkKey, (req, res) => {
    exec("shutdown /r /t 0");
    res.send("Restarting Laptop...");
});

// Shutdown Laptop
app.get("/shutdown", checkKey, (req, res) => {
    exec("shutdown /s /t 0");
    res.send("Shutting Down Laptop...");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
    console.log("==================================");
    console.log(" Remote Control Server Running");
    console.log(` Port: ${PORT}`);
    console.log("==================================");
});
