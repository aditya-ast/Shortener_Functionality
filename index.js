import express from 'express';
import 'dotenv/config'
import userrouter from './routes/user.route.js';
import urlrouter from './routes/url.route.js'
import { authenticationMiddleware } from './middlewares/auth.middleware.js';

const app = express();
const port = process.env.PORT ?? 8268

app.use(express.json())
app.use(authenticationMiddleware)

app.use('/user', userrouter)
app.use('/', urlrouter)

app.listen(port, ()=> console.log(`The Server is running on PORT: ${port}`))