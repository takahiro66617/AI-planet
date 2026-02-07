import { Hono } from 'hono'
// @ts-ignore
import indexHtml from '../public/index.html?raw'

const app = new Hono()

app.get('/', (c) => c.html(indexHtml))

app.get('/api/hello', (c) => {
  return c.json({ message: 'Hello from Hono!' })
})

export default app
