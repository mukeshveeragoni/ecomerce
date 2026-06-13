const express = require('express');
const app = express();
const port = 3000;
const getRoutes = require('./routes/getRoutes')
const postRoutes = require('./routes/postRoutes')
app.use(express.json())


app.use('/getmethods', getRoutes)
app.use('/postmethods' ,postRoutes)


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

