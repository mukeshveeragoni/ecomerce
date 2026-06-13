// const express = require('express');
// const app = express();
// const port = 3000;

// // Middleware
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Static Files
// app.use('/static', express.static('public'));

// // Home Route
// app.get('/', (req, res) => {
//     res.send('Welcome to Express.js');
// });

// // POST Route
// app.post('/submit', (req, res) => {
//     const { name } = req.body;
//     res.send(`Received: ${name}`);
// });

// // Start Server
// app.listen(port, () => {
//     console.log(`Server is running at http://localhost:${port}`);
// });



//static 
// const express = require('express')
// const app = express()
// const port  = 3000;



// app.use(express.urlencoded({ extended: true }));
// app.get('/',(req,res)=>{
//     res.sendFile(__dirname + '/public/index.html')
// })

// app.listen(port, () => {
//     console.log(`Server is running at http://localhost:${port}`);
// });

//form 
const express = require('express');
const app = express();

app.use(express.static('public'))
app.use(express.json());
app.use(express.urlencoded({extended:true}))


app.post('/submit-form', (req, res) => {
  const { name, email, course, age } = req.body;

  const errors = [];

  // Validate Name: required, length 3-30
  if (!name || name.trim().length < 3 || name.trim().length > 30) {
    errors.push('Name must be between 3 and 30 characters.');
  }

  // Validate Email: required, simple regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push('Valid email is required.');
  }

  // Validate Course: requi red, length 2-20
  if (!course || course.trim().length < 2 || course.trim().length > 20) {
    errors.push('Course must be between 2 and 20 characters.');
  }

  // Validate Age: number between 10 and 100
  const ageNum = Number(age);
  if (!age || isNaN(ageNum) || ageNum < 10 || ageNum > 100) {
    errors.push('Age must be a number between 10 and 100.');
  }

  if (errors.length > 0) {
    // If errors found, respond with error messages and a link to retry
    res.status(400).send(`
      <h3>Errors:</h3>
      <ul>${errors.map(e => `<li>${e}</li>`).join('')}</ul>
      <a href="/form.html">Go Back</a>
    `);
  } else {
    // If valid, show success message and submitted data
    res.send(`
      <h2>Student Registered Successfully!</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Course:</strong> ${course}</p>
      <p><strong>Age:</strong> ${age}</p>
      <a href="/form.html">Register another student</a>
    `);
  }
});




app.listen(3000, () => {
    console.log(`Server is running at http://localhost:3000`);
});
