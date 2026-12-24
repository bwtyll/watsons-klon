import { app } from './app.mjs'

const PORT = Number(process.env.API_PORT || 3001)

app.listen(PORT, () => console.log(`Express catalog API running on http://localhost:${PORT}`))
