import express from 'express';
import bodyParser from 'body-parser';
import routes from './routes';
import { fetchAndStoreTodos } from './fetchData';

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use('/api', routes);

app.listen(PORT, async () => {
    console.log(`Backend running on http://localhost:${PORT}`);
    await fetchAndStoreTodos();
});
