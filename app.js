
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const fs = require('fs');
const app = express();
app.use(express.json());

const swaggerDocument = JSON.parse(fs.readFileSync('./swagger.json'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req,res)=>{
  res.send('Rent Collection API with Swagger UI');
});

app.listen(3000, ()=>{
  console.log('Server running on http://localhost:3000');
  console.log('Swagger UI on http://localhost:3000/api-docs');
});
