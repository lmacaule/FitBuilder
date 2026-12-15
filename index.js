
const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

// Home Page
app.get('/', (req, res) => {
    res.sendFile('public/index.html', { root: __dirname });
});

// Get Exercises from Kinetic API
app.get('/exercises', async (req, res) => {
    console.log('Attempting to get exercises');

    const muscle = req.query.muscle || '';
    const equipment = req.query.equipment || '';
    const level = req.query.level || '';
    const search = req.query.q || '';

    const url = new URL('https://api.kinetic.place/v1/exercises');

    url.searchParams.set('limit', '50');

    if (muscle) {
        url.searchParams.set('muscle', muscle);
    }

    if (equipment) {
        url.searchParams.set('equipment', equipment);
    }

    if (level) {
        url.searchParams.set('level', level);
    }

    if (search) {
        url.searchParams.set('q', search);
    }

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Exercise API request failed');
        }

        const data = await response.json();
        res.json(data);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: 'An error occurred when retrieving exercises'
        });
    }
});

// Get Saved Workouts
app.get('/workouts', async (req, res) => {
    console.log('Attempting to get all workouts');

    const { data, error } = await supabase
        .from('workouts')
        .select()
        .order('created_at', { ascending: false });

    if (error) {
        console.log(error);
        res.status(500).json({
            message: 'An error occurred when retrieving workouts'
        });
    } else {
        res.json(data);
    }
});

// Save a Workout
app.post('/workout', async (req, res) => {
    console.log('Attempting to save workout');

    const workoutName = req.body.workoutName;
    const exercises = req.body.exercises;

    if (typeof workoutName !== 'string' ||
        !workoutName.trim() ||
        !Array.isArray(exercises) ||
        exercises.length === 0) {

        res.status(400).json({
            message: 'Please enter a workout name and add exercises'
        });
        return;
    }

    const { data, error } = await supabase
        .from('workouts')
        .insert([
            {
                workout_name: workoutName.trim(),
                exercises: exercises
            }
        ])
        .select();

    if (error) {
        console.log(error);
        res.status(500).json({
            message: 'An error occurred when saving your workout'
        });
    } else {
        res.json(data);
    }
});

app.listen(port, () => {
    console.log(`FitBuilder is available on port: ${port}`);
});
