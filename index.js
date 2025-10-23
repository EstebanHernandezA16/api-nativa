import http from 'http'
import fs from 'fs'
const desiredPort = process.env.PORT ?? 3001

const processRequest = (req, res) => {
  if (req.url === '/') {
    res.statusCode = 200 // Ok
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.end('Bienvenido a mi inicio')
  } else if (req.url === '/contacto') {
    res.statusCode = 200 // Ok
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.end('Bienvenido a mi contacto')
  } else if (req.url === '/imagen-p5r.jpeg') {
    fs.readFile('./P5R.jpeg', (err, data) => {
      if (err) {
        res.statusCode = 500
        res.end('<h1> 500 Internal server error</h1>')
      } else {
        res.setHeader('Content-Type', 'image/jpeg')
        res.end(data)
      }
    })
  } else {
    res.statusCode = 404 // Not Found
    res.end('404')
  }
}

const server = http.createServer(processRequest)
server.listen(desiredPort, () => {
  console.log(`Server Listening on port http://localhost:${desiredPort}`)
})
