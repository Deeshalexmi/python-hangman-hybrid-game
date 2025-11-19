var QRCode = require('qrcode'); // Add this line to require the QRCode library
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var nodemailer = require('nodemailer');
var mysql = require('mysql');


var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// Database connection
var db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'user_registration'
});

db.connect((error) => {
  if (error) {
    console.log(error);
  } else {
    console.log("MYSQL Connected...");
  }
});


// Use body-parser for JSON parsing
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Generate QR Code
app.get('/qrcode', (req, res) => {
  const url = 'http://localhost:3000/flip_card_2';

  QRCode.toDataURL(url, (err, qrCodeURL) => {
    if (err) {
      res.status(500).send('Internal Server Error');
    } else {
      res.send(`<img src="${qrCodeURL}" alt="QR Code"/>`);
    }
  });
});

// Setup email transporter
var transporter = nodemailer.createTransport({
  service: 'gmail', // Use your email service provider
  auth: {
      user: 'mickey.code28@gmail.com',
      pass: 'vjak pzyv nbcl izst' // Consider using environment variables for sensitive information
  }
});

// Email sending route
app.post('/send-email', function(req, res) {
  var emails = req.body.emails; // Changed to handle multiple emails
  var qrCode = req.body.qrCode;

  var mailOptions = {
      from: 'mickey.code28@gmail.com',
      to: 'deesha.chandran24@gmail.com,', // Handle multiple recipients
      subject: 'Your QR Code',
      text: 'Here is your QR code.',
      attachments: [{
          filename: 'qr_code.png',
          path: qrCode,
          cid: 'qrCode' // cid is used to reference the image in the HTML body
      }]
  };

  transporter.sendMail(mailOptions, function(error, info) {
      if (error) {
          console.error(error);
          res.status(500).send('Failed to send email.');
      } else {
          res.status(200).send('Email sent successfully!');
      }
  });
});

app.post('/signup', (req, res) => {
  const { username, email, password } = req.body;
  console.log('Signup data:', { username, email, password });

  if (!username || !email || !password) {
    return res.status(400).send('Missing required fields.');
  }

  db.query('INSERT INTO users (username, email, password, is_active) VALUES (?, ?, ?, ?)', [username, email, password, true], (error, results) => {
    if (error) {
      console.error('Signup error:', error);
      res.status(500).send('Signup failed.');
    } else {
      res.redirect('/login');
    }
  });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  console.log('Signup data:', { username, password });
  
  if (!username || !password) {
    return res.status(400).send('Username and password are required.');
  }

  db.query('SELECT * FROM users WHERE username = ? AND password = ? AND is_active = TRUE', [username, password], (error, results) => {
    if (error) {
      console.error('Login error:', error);
      res.status(500).send('Login failed.');
    } else if (results.length > 0) {
      // User is active and credentials match
      res.redirect('/terms&conditions'); // Redirect to a welcome or dashboard page
    } else {
      res.status(401).send('Invalid credentials or user not active.');
    }
  });
});

app.get('/leaderboard', (req, res) => {
  db.query('SELECT username, score FROM leaderboard ORDER BY score DESC', (error, results) => {
    if (error) {
      console.error('Database query error:', error);
      res.status(500).send('Internal Server Error');
    } else {
      // Determine the highest score
      const highestScore = results.length > 0 ? results[0].score : 0;

      // Render the leaderboard with the highest score
      res.render('leaderboard', { leaderboard: results, highestScore: highestScore });
    }
  });
});


app.post('/update-score', (req, res) => {
  const { username, score } = req.body;

  // Update or insert the score for the user
  db.query('INSERT INTO leaderboard (username, score) VALUES (?, ?) ON DUPLICATE KEY UPDATE score = VALUES(score)', [username, score], (error, results) => {
    if (error) {
      console.error('Database update error:', error);
      res.status(500).send('Internal Server Error');
    } else {
      res.status(200).send('Score updated successfully');
    }
  });
});


// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);


// Routes
app.get('/welcome', (req, res) => { 
  res.render('welcome'); 
});

app.get('/login', (req, res) => { 
  res.render('login'); 
});

app.get('/signup', (req, res) => { 
  res.render('signup'); 
});

app.get('/terms&conditions', (req, res) => { 
  res.render('terms&conditions'); 
});

app.get('/qr_code', (req, res) => { 
  res.render('qr_code'); 
});

app.get('/flip_card', (req, res) => { 
  res.render('flip_card'); 
});

app.get('/flip_card_2', (req, res) => { 
  res.render('flip_card_2'); 
});

app.get('/hangman_1', (req, res) => { 
  res.render('hangman_1'); 
});

app.get('/hangman_2', (req, res) => { 
  res.render('hangman_2'); 
});

app.get('/hangman_3', (req, res) => { 
  res.render('hangman_3'); 
});

app.get('/hangman_4', (req, res) => { 
  res.render('hangman_4'); 
});

app.get('/hangman_5', (req, res) => { 
  res.render('hangman_5'); 
});

app.get('/hangman_6', (req, res) => { 
  res.render('hangman_6'); 
});

app.get('/hangman_7', (req, res) => { 
  res.render('hangman_7'); 
});

app.get('/hangman_8', (req, res) => { 
  res.render('hangman_8'); 
});

app.get('/hangman_9', (req, res) => { 
  res.render('hangman_9'); 
});

app.get('/hangman_10', (req, res) => { 
  res.render('hangman_10'); 
});

app.get('/hangman_11', (req, res) => { 
  res.render('hangman_11'); 
});

app.get('/hangman_12', (req, res) => { 
  res.render('hangman_12'); 
});

app.get('/hangman_13', (req, res) => { 
  res.render('hangman_13'); 
});

app.get('/hangman_14', (req, res) => { 
  res.render('hangman_14'); 
});

app.get('/hangman_15', (req, res) => { 
  res.render('hangman_15'); 
});

app.get('/hangman_16', (req, res) => { 
  res.render('hangman_16'); 
});

app.get('/hangman_17', (req, res) => { 
  res.render('hangman_17'); 
});

app.get('/hangman_18', (req, res) => { 
  res.render('hangman_18'); 
});

app.get('/hangman_19', (req, res) => { 
  res.render('hangman_19'); 
});

app.get('/hangman_20', (req, res) => { 
  res.render('hangman_20'); 
});

app.get('/hangman_21', (req, res) => { 
  res.render('hangman_21'); 
});

app.get('/hangman_22', (req, res) => { 
  res.render('hangman_22'); 
});

app.get('/hangman_23', (req, res) => { 
  res.render('hangman_23'); 
});

app.get('/hangman_24', (req, res) => { 
  res.render('hangman_24'); 
});

app.get('/hangman_25', (req, res) => { 
  res.render('hangman_25'); 
});

app.get('/hangman_26', (req, res) => { 
  res.render('hangman_26'); 
});

app.get('/hangman_27', (req, res) => { 
  res.render('hangman_27'); 
});

app.get('/hangman_28', (req, res) => { 
  res.render('hangman_28'); 
});

app.get('/hangman_29', (req, res) => { 
  res.render('hangman_29'); 
});

app.get('/hangman_30', (req, res) => { 
  res.render('hangman_30'); 
});

for (let i = 1; i <= 30; i++) {
  app.get('/hangman_:id', (req, res) => {
    const gameId = req.params.id;
    res.render('hangman', { gameId });
  });
}

app.get('/leaderboard', (req, res) => { 
  res.render('leaderboard'); 
});

app.get('/mainmenu', (req, res) => { 
  res.render('mainmenu'); 
});

// Catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// Error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

var PORT = 3001; // Define your port here
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});

module.exports = app;
