
// Retrieve saved workouts from the backend
async function getWorkouts() {

    const status = document.getElementById('workoutStatus');

    status.textContent = 'Loading workouts...';

    try {

        const response = await fetch('/workouts');

        if (!response.ok) {
            throw new Error('Unable to retrieve workouts');
        }

        const workouts = await response.json();

        displayWorkouts(workouts);
        populateChart(workouts);

    } catch (error) {

        console.log(error);

        status.textContent = 'Unable to load workouts. Please try again.';

    }

}


// Display saved workouts
function displayWorkouts(workouts) {

    const container = document.getElementById('savedWorkouts');
    const status = document.getElementById('workoutStatus');
    const count = document.getElementById('workoutCount');

    container.innerHTML = '';

    count.textContent = 'Total saved workouts: ' + workouts.length;

    if (workouts.length === 0) {

        status.textContent = 'No saved workouts yet. Build your first workout!';
        return;

    }

    status.textContent = workouts.length + ' saved workout(s).';

    workouts.forEach(function(workout) {

        const card = document.createElement('div');
        card.className = 'workoutCard';

        const name = document.createElement('h3');
        name.textContent = workout.workout_name;

        const date = document.createElement('p');
        date.textContent = 'Saved on: ' +
            new Date(workout.created_at).toLocaleDateString();

        const exerciseList = document.createElement('ul');

        workout.exercises.forEach(function(exercise) {

            const item = document.createElement('li');

            item.textContent = exercise.name + ' - ' +
                exercise.sets + ' sets x ' +
                exercise.reps + ' reps';

            exerciseList.appendChild(item);

        });

        card.appendChild(name);
        card.appendChild(date);
        card.appendChild(exerciseList);

        container.appendChild(card);

    });

}


// Create a chart of targeted muscle groups
function populateChart(workouts) {

    const muscleCounts = {};

    workouts.forEach(function(workout) {

        workout.exercises.forEach(function(exercise) {

            const muscles = (exercise.muscle || 'Not specified').split(',');

            muscles.forEach(function(muscle) {

                muscle = muscle.trim();

                if (muscleCounts[muscle]) {
                    muscleCounts[muscle]++;
                } else {
                    muscleCounts[muscle] = 1;
                }

            });

        });

    });

    const labels = Object.keys(muscleCounts);
    const counts = Object.values(muscleCounts);

    if (labels.length === 0) {

        document.getElementById('chartSummary').textContent =
            'Save a workout to view your muscle group breakdown.';

        return;

    }

    document.getElementById('chartSummary').textContent =
        labels.map(function(label, index) {
            return label + ': ' + counts[index];
        }).join(' | ');

    const ctx = document.getElementById('muscleChart');

    new Chart(ctx, {

        type: 'bar',

        data: {

            labels: labels,

            datasets: [{
                label: 'Saved Exercises by Muscle Group',
                data: counts,
                backgroundColor: '#111111',
                borderColor: '#111111',
                borderWidth: 1
            }]

        },

        options: {

            responsive: true,

            scales: {

                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }

            },

            plugins: {

                legend: {
                    display: false
                },

                title: {
                    display: true,
                    text: 'Exercises by Muscle Group'
                }

            }

        }

    });

}


window.onload = function() {

    getWorkouts();

};
