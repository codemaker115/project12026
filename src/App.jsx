import { useState } from 'react';

export default function Home() {

    const [bodyWeight, setbw] = useState(''); //to allow us to control the user input if needed
    const bwAsNumber = Number(bodyWeight); //to hold the input as an a number, runs every re-render/maninpulation/edit...
    const weightClass = setWeightClass(bwAsNumber); 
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
    

        <p>Your wc is: {weightClass} </p>

        <h3>Please Select Your Lift Of Choice</h3>
        <Squat bodyWeightx={bwAsNumber}/>
        <Bench bodyWeightx={bwAsNumber}/>
        <Deadlift bodyWeightx={bwAsNumber}/>



        {/*&& renders the <p> if the condition is met*/}
        {bwAsNumber > 100 && bwAsNumber < 250 && <p>your weight is over 100 lbs and under 250 look: {bwAsNumber}</p>}

        </>
    )
}

function Squat({bodyWeightx}){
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

        {view && liftAsNumber > 100 && <p>You can squat over 100 lbs!! and your weight class is: {bodyWeightx}</p>}



        </>
    );
}

function Bench({bodyWeightx}){
    return(
        <button>Bench</button>
    );
}

function Deadlift({bodyWeightx}){

    return(
        <button>Deadlift</button>
    );
}

function CompareAgainst({lift, weigthClass}){

}

function setWeightClass(UserBodyWeight){  //notice no {} for simple function param in this instance
    {/* 8 total ipf weigth classes
        59, 66, 74, 83, 93, 105, 120, 120+ kg weight classes
        */}

    const forlbs = 2.20462;     
    if(UserBodyWeight < 59 * forlbs){ 
        return 59; 
    }
    else if(UserBodyWeight <  66 * forlbs){
        return 66;  //> 105 kgs = 120 kg weight class 
    }
    else if(UserBodyWeight < 74 * forlbs){
        return 74; 
    }
    else if(UserBodyWeight < 83 * forlbs){
        return 83;
    }
    else if(UserBodyWeight < 93 * forlbs){
        return 93; 
    }
    else if(UserBodyWeight < 105 * forlbs){
        return 105;
    }
    else if(UserBodyWeight < 120 * forlbs){
        return 120;
    }
    else if(UserBodyWeight > 120){
        return 121;
    }
    else return 0; 
}