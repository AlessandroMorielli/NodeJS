import express from "express"
import {dbConnection} from "./db.module.js";

const app = express();

app.use(express.json())

app.post("/api/bookings/reserve", async function (request, response) {
    try {
        const pool = await dbConnection(/*параметры для подключения к БД*/)
        const {event_id, user_id} = request.body;

        const res = await pool.query(`
            SELECT event_id, user_id 
            FROM events
            JOIN bookings ON events.id = bookings.event_id
            WHERE events.id = $1 AND bookings.user_id = $2
        `, [event_id, user_id]);

        const isAlreadyBooked = () => !!res.rows.length

        if (!isAlreadyBooked()) {
            try {
                await pool.query(`
                    INSERT INTO bookings (event_id, user_id, created_at)
                    VALUES ($1, $2, NOW())
                `, [event_id, user_id]);
                response.status(201).json({message: 'Message'});
            } catch (err) {
                response.status(500).json({message: 'Internal server error'});
            }
        } else {
            response.status(400).json({message: 'Error message'});
        }
    } catch (err) {
        response.status(500).json({message: 'Internal server error'});
    }
});

app.listen(3000);