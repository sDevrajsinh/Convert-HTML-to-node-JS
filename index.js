const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 8000;

app.set('view engine', 'ejs');

// Logging middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toString()}] ${req.method} ${req.url}`);
    next();
});

// Static files
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
    res.render('index');
});

app.get('/form', (req, res) => {
    res.render('form');
});

app.post('/submit', (req, res) => {
    const { name, email } = req.body;
    res.send(`Form submitted with name: ${name}, email: ${email}`);
});

// 404 Error handler
app.use((req, res) => {
    res.status(404).send("404 - Page not found");
});

// Start server
app.listen(port, (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log(`Server is running on port ${port}`);
    }
});
