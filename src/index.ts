import express from 'express';
import router from './routes';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173'
}));
app.use(router);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});