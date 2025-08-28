const express = require('express')
const dotenv = require('dotenv').config()


const app = express()

const PORT = process.env.PORT || 5000

app.get('/api/contacts', (req, res) => {
  res.status(200).json({message :'Get all contacts', status: 'success'})
})


app.listen(PORT, () => {
  console.log(`Server running on port :${PORT}`)
})