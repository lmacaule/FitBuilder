
var selectedExercises = [];

// Retrieve exercises from the backend
async function getExercises() {

    const search = document.getElementById('search').value.trim();
    const muscle = document.getElementById('muscle').value;
    const equipment = document.getElementById('equipment').value;
    const level = document.getElementById('level').value;

    const status = document.getElementById('status');
    const results = document.getElementById('exerciseResults');

    status.textContent = 'Loading exercises...';
    results.innerHTML = '';

    const params = new URLSearchParams();

    if (search) {
        params.append('q', search);
    }

    if (muscle) {
        params.append('muscle', muscle);
    }

    if (equipment) {
        params.append('equipment', equipment);
    }

    if (level) {
        params.append('level', level);
    }

    try {

        const response = await fetch('/exercises?' + params.toString());

        if (!response.ok) {
            throw new Error('Unable to retrieve exercises');
        }

        const responseJson = await response.json();
        const exercises = responseJson.data;

        displayExercises(exercises);

    } catch (error) {

        console.log(error);
        status.textContent = 'Unable to load exercises. Please try again.';

    }
}


// Display exercise cards
function displayExercises(exercises) {

    const results = document.getElementById('exerciseResults');
    const status = document.getElementById('status');

    results.innerHTML = '';

    if (exercises.length === 0) {
        status.textContent = 'No matching exercises found. Try clearing your search or changing your filters.';
        return;
    }

    status.textContent = exercises.length + ' exercises found.';

    exercises.forEach(function(exercise) {

        const card = document.createElement('div');
        card.className = 'exerciseCard';

        const name = document.createElement('h3');
        name.textContent = exercise.name;

        const muscle = document.createElement('p');

        const muscleNames = (exercise.muscleGroups || [])
            .filter(function(group) {
                return group.type === 'primary';
            })
            .map(function(group) {
                return group.name || group.slug;
            });

        muscle.textContent = 'Muscles: ' + 
            (muscleNames.join(', ') || 'Not specified');

        const equipment = document.createElement('p');

        const equipmentNames = (exercise.equipment || []).map(function(item) {
            return item.name;
        });
        
        equipment.textContent = 'Equipment: ' +
            (equipmentNames.join(', ') || 'Not specified');

        const difficulty = document.createElement('p');

        difficulty.textContent = 'Difficulty: ' +
    (exercise.difficultyLevel || 'Not specified');

        const details = document.createElement('details');
        const summary = document.createElement('summary');

        summary.textContent = 'View Instructions';
        details.appendChild(summary);

        const instructions = document.createElement('ol');

        (exercise.instructions || []).forEach(function(instruction) {

            const step = document.createElement('li');
            step.textContent = instruction;
            instructions.appendChild(step);

        });

        details.appendChild(instructions);

        const addButton = document.createElement('button');
        addButton.textContent = '+ Add to Workout';

        addButton.onclick = function() {
            addExercise(exercise, muscleNames.join(', '));
        };

        card.appendChild(name);
        card.appendChild(muscle);
        card.appendChild(equipment);
        card.appendChild(difficulty);
        card.appendChild(details);
        card.appendChild(addButton);

        results.appendChild(card);

    });

}


// Add an exercise to the current workout
function addExercise(exercise, muscle) {

    const alreadyAdded = selectedExercises.some(function(item) {
        return item.id === exercise.id;
    });

    if (alreadyAdded) {

        Swal.fire({
            icon: 'info',
            title: 'Already Added',
            text: 'This exercise is already in your workout.',
            confirmButtonColor: '#8E5A78'
        });

        return;
    }

    selectedExercises.push({
        id: exercise.id,
        name: exercise.name,
        muscle: muscle,
        sets: 3,
        reps: 10
    });

    displayWorkout();

    Swal.fire({
        icon: 'success',
        title: 'Exercise Added',
        text: exercise.name + ' was added to your workout.',
        confirmButtonColor: '#8E5A78'
    });

}


// Display the current workout
function displayWorkout() {

    const workout = document.getElementById('selectedExercises');

    workout.innerHTML = '';

    if (selectedExercises.length === 0) {
        workout.textContent = 'Your workout is currently empty.';
        return;
    }

    selectedExercises.forEach(function(exercise, index) {

        const item = document.createElement('div');
        item.className = 'selectedExercise';

        const name = document.createElement('h3');
        name.textContent = exercise.name;

        const setsLabel = document.createElement('label');
        setsLabel.textContent = 'Sets';
        setsLabel.htmlFor = 'sets' + index;

        const sets = document.createElement('input');
        sets.type = 'number';
        sets.id = 'sets' + index;
        sets.min = 1;
        sets.value = exercise.sets;

        sets.oninput = function() {
            selectedExercises[index].sets = Number(sets.value);
        };

        const repsLabel = document.createElement('label');
        repsLabel.textContent = 'Repetitions';
        repsLabel.htmlFor = 'reps' + index;

        const reps = document.createElement('input');
        reps.type = 'number';
        reps.id = 'reps' + index;
        reps.min = 1;
        reps.value = exercise.reps;

        reps.oninput = function() {
            selectedExercises[index].reps = Number(reps.value);
        };

        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove Exercise';
        removeButton.className = 'secondaryButton';

        removeButton.onclick = function() {

            selectedExercises.splice(index, 1);
            displayWorkout();

        };

        item.appendChild(name);
        item.appendChild(setsLabel);
        item.appendChild(sets);
        item.appendChild(repsLabel);
        item.appendChild(reps);
        item.appendChild(removeButton);

        workout.appendChild(item);

    });

}


// Save a workout to Supabase through the backend
async function saveWorkout(event) {

    event.preventDefault();

    const workoutName = document.getElementById('workoutName').value.trim();

    if (!workoutName || selectedExercises.length === 0) {

        Swal.fire({
            icon: 'warning',
            title: 'Incomplete Workout',
            text: 'Enter a workout name and add at least one exercise.',
            confirmButtonColor: '#8E5A78'
        });

        return;
    }

    const invalidExercise = selectedExercises.some(function(exercise) {

        return !Number.isInteger(exercise.sets) ||
               !Number.isInteger(exercise.reps) ||
               exercise.sets < 1 ||
               exercise.reps < 1;

    });

    if (invalidExercise) {

        Swal.fire({
            icon: 'warning',
            title: 'Invalid Sets or Repetitions',
            text: 'Please enter positive whole numbers.',
            confirmButtonColor: '#8E5A78'
        });

        return;
    }

    try {

        const response = await fetch('/workout', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                workoutName: workoutName,
                exercises: selectedExercises
            })

        });

        if (!response.ok) {
            throw new Error('Unable to save workout');
        }

        await response.json();

        Swal.fire({
            icon: 'success',
            title: 'Workout Saved!',
            text: 'Your workout has been saved successfully.',
            confirmButtonColor: '#8E5A78'
        });

        selectedExercises = [];

        document.getElementById('workoutForm').reset();

        displayWorkout();

    } catch (error) {

        console.log(error);

        Swal.fire({
            icon: 'error',
            title: 'Something Went Wrong',
            text: 'Unable to save your workout. Please try again.',
            confirmButtonColor: '#111111'
        });

    }

}


// Run functions when the page loads
window.onload = function() {

    getExercises();
    displayWorkout();

    document.getElementById('searchForm').addEventListener('submit', function(event) {

        event.preventDefault();
        getExercises();

    });

    document.getElementById('searchForm').addEventListener('reset', function() {

        setTimeout(getExercises, 0);

    });

    document.getElementById('workoutForm').addEventListener('submit', saveWorkout);

};
