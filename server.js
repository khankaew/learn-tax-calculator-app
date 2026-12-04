const app = require('./app');
const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Tax Calculator listening on port ${port}`));
