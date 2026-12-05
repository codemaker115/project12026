import { useState } from 'react';

export default function Home() {

    const [bodyWeight, setbw] = useState(''); //to allow us to control the user input if needed
    const bwAsNumber = Number(bodyWeight); //to hold the input as an a number, runs every re-render/maninpulation/edit...
    //... state change

    return (
        <>
        <label>
            What is your body weight? 
            <input
                value={bodyWeight}
                onChange={e => setbw(e.target.value)}
                type="number"
            />lbs
        </label>

        <h3>Please Select Your Lift Of Choice</h3>
        <Squat></Squat> 
        <Bench></Bench>
        <Deadlift></Deadlift>



        {/*&& renders the <p> if the condition is met*/}
        {bwAsNumber > 100 && bwAsNumber < 250 && <p>your weight is over 100 lbs and under 250 look: {bwAsNumber}</p>}

        </>
    )
}

function Squat(){
    const [view, setView] = useState(false); 
    const[lift, setLift] = useState('');
    const liftAsNumber = Number(lift); 

    function handleClickS(){
        setView(!view); //notice we did not do a simple toggle, since v = !v will not persist and more
    }

    return(
        <>
        <button onClick={handleClickS}>Squat</button>

        {view &&
        <label>
            Please enter your squat 1 rep max: 
            <input
                value={lift}
                onChange={e => setLift(e.target.value)}
                type = "number"
            />lbs
        </label>
        }

        {view && liftAsNumber > 100 && <p>You can squat over 100 lbs!!</p>}


        </>


    );
}

function Bench(){
    return(
        <button>Bench</button>
    );
}
function Deadlift(){

    return(
        <button>Deadlift</button>
    );
}