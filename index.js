import express from 'express'
import 'dotenv/config'


const app = express()

app.get('/', (req, res) => {
  res.send('Hello World')
})
n
app.listen(3000)