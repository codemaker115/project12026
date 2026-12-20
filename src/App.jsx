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
    
        {/*pure*/}
        <p>You're in the {weightClass} lbs weight class!</p>

        <h3>Please Select Your Lift Of Choice</h3>
        <Squat WeightClassInput={weightClass}/>
        <Bench bodyWeightx={bwAsNumber}/>
        <Deadlift bodyWeightx={bwAsNumber}/>



        {/*&& renders the <p> if the condition is met*/}
        {bwAsNumber > 100 && bwAsNumber < 250 && <p>your weight is over 100 lbs and under 250 look: {bwAsNumber}</p>}

        </>
    )
}

function Squat({WeightClassInput}){
    const [view, setView] = useState(false); 
    const[lift, setLift] = useState('');
    const liftAsNumber = Number(lift); 

    let WRPercent = 0;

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

        {/*temporary workspace for % display*/} 

        {view && liftAsNumber > 0 && <p>You can squat over 100 lbs!! and your weight class is: {WeightClassInput}</p>}
        {view &&  liftAsNumber / 530.21 > .75 && <p>Your lift is over 75% of the WR for the {WeightClassInput} lbs weight class. It is: {liftAsNumber / 530.21 * 100}%</p>}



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
    
    let temp = 0;

    const forlbs = 2.20462;     
    if(UserBodyWeight < 59 * forlbs){ 
        temp = 59 * forlbs; //doing this here to not have to do it every single time a weight class is displayed
        return Math.trunc(temp * 100) / 100;
    }
    else if(UserBodyWeight <  66 * forlbs){
        temp = 66 * forlbs; 
        return Math.trunc(temp * 100) / 100;
    }
    else if(UserBodyWeight < 74 * forlbs){
        temp = 74 * forlbs; 
        return Math.trunc(temp * 100) / 100;
    }
    else if(UserBodyWeight < 83 * forlbs){
        temp = 83 * forlbs; 
        return Math.trunc(temp * 100) / 100;
    }
    else if(UserBodyWeight < 93 * forlbs){
        temp = 93 * forlbs; 
        return Math.trunc(temp * 100) / 100;
    }
    else if(UserBodyWeight < 105 * forlbs){
        temp = 105 * forlbs; 
        return Math.trunc(temp * 100) / 100;
    }
    else if(UserBodyWeight < 120 * forlbs){
        temp = 120 * forlbs; 
        return Math.trunc(temp * 100) / 100;
    }
    else if(UserBodyWeight > 120){
        return 300;
    }
    else return 0; 
}
