import { useState } from 'react';

//thank you for looking at my code.
//the purpose of this code was to get a project under my belt with react, no matter how small
//the idea was to get a project done, then get to the next (and learn a lot along the way)

export default function Home() {

    const [bodyWeight, setbw] = useState(''); //to allow us to control the user input if needed
    const bwAsNumber = Number(bodyWeight); //to hold the input as an a number, runs every re-render/maninpulation/edit... state change
    const weightClass = setWeightClass(bwAsNumber);

    return (
        <>
            <h3>World Record Percent Calculator. </h3>
            <label>
                What is your body weight?
                <input
                    value={bodyWeight}
                    onChange={e => setbw(e.target.value)}
                    type="number"
                />lbs
            </label>

            {weightClass == 300 && <p>You are in the 264.55+ lbs weightclass!</p>}
            {weightClass >= 1 && weightClass < 300 && <p>You are in the {weightClass} lbs weight class!</p>}

            <h3>Please Select Your Lift Of Choice</h3>
            <Squat WeightClassInput={weightClass} />
            <Bench WeightClassInput={weightClass} />
            <Deadlift WeightClassInput={weightClass} />

            <br />
            <br />
            <p>From the International Powerlifting Federation's Men's Open World Classic Records.</p>
            <p>All records converted from kgs to lbs using 2.20462, then doing a strict cutoff with no rounding at 2 decimal places.</p>
            <p>Records last updated: 12/25/2026.</p>
        </>
    )
}

function Squat({ WeightClassInput }) {
    const [view, setView] = useState(false);
    const [lift, setLift] = useState('');
    const liftAsNumber = Number(lift);
    let specialDisplay = 0;
    specialDisplay = PercentOfWRSquat(liftAsNumber, WeightClassInput);

    function handleClickS() {
        setView(!view); //notice we did not do a simple toggle, since v = !v will not persist and more
    }

    return (
        <>
            <button onClick={handleClickS}>Squat</button>

            {view &&
                <label>
                    Please enter your Squat 1 rep max:
                    <input
                        value={lift}
                        onChange={e => setLift(e.target.value)}
                        type="number"
                    />lbs
                </label>
            }

            {view && liftAsNumber > 0 && WeightClassInput == 300 && <p>You've Squatted {PercentOfWRSquat(liftAsNumber, WeightClassInput)}% of the WR! For the 264.55+ lbs weight class!</p>}
            {view && liftAsNumber > 0 && WeightClassInput < 300 && WeightClassInput > 0 && <p>You've Squatted {PercentOfWRSquat(liftAsNumber, WeightClassInput)}% of the WR! For the {WeightClassInput} lbs weight class! </p>}
            {view && specialDisplay >= 90 && <p>Outstanding! You have Squatted 90% or more of the WR!!!</p>}

        </>
    );
}

function Bench({ WeightClassInput }) {
    const [view, setView] = useState(false);
    const [lift, setLift] = useState('');
    const liftAsNumber = Number(lift);
    let specialDisplay = 0;
    specialDisplay = PercentOfWRBench(liftAsNumber, WeightClassInput);

    function handleClickB() { setView(!view); }

    return (
        <>

            <button onClick={handleClickB}>Bench</button> {/*Toggling the bench display*/}
            {view &&

                <label>
                    Please enter your Bench 1 rep max:
                    <input
                        value={lift}
                        onChange={e => setLift(e.target.value)} //event changes value
                        type="number"
                    />lbs
                </label>
            }

            {view && liftAsNumber > 0 && WeightClassInput == 300 && <p>You've Benched {PercentOfWRBench(liftAsNumber, WeightClassInput)}% of the WR for the 264.55+ lbs weight class!</p>}
            {view && liftAsNumber > 0 && WeightClassInput > 0 && WeightClassInput < 300 && <p>You've Benched {PercentOfWRBench(liftAsNumber, WeightClassInput)}% of the WR for the {WeightClassInput} lbs weight class!</p>}
            {view && specialDisplay >= 90 && <p>Outstanding! You have Benched 90% or more of the WR!!!</p>}
        </>
    );
}

function Deadlift({ WeightClassInput }) {
    const [view, setView] = useState(false);
    const [lift, setLift] = useState('');
    const liftAsNumber = Number(lift);
    let specialDisplay = 0;
    specialDisplay = PercentOfWRDeadLift(liftAsNumber, WeightClassInput);

    function handleClickD() { setView(!view); }

    return (
        <>
            <button onClick={handleClickD}>Deadlift</button> {/*Toggling the deadlift display*/}

            {view &&

                <label>
                    Please enter your Deadlift 1 rep max:
                    <input
                        value={lift}
                        onChange={e => setLift(e.target.value)}
                        type="number"
                    />lbs
                </label>
            }

            {view && liftAsNumber > 0 && WeightClassInput == 300 && <p>You've Deadlifted {PercentOfWRDeadLift(liftAsNumber, WeightClassInput)}% of the WR for the 264.55+ lbs weight class!</p>}
            {view && liftAsNumber > 0 && WeightClassInput > 0 && WeightClassInput < 300 && <p>You've Deadlifted {PercentOfWRDeadLift(liftAsNumber, WeightClassInput)}% of the WR for the {WeightClassInput} lbs weight class!</p>}
            {view && specialDisplay >= 90 && <p>Outstanding! You have Deadlifted 90% or more of the WR!!!</p>}
        </>
    );
}


function setWeightClass(UserBodyWeight) {  //notice no {} for simple function param in this instance
    {/* 8 total ipf weight classes
        59, 66, 74, 83, 93, 105, 120, 120+ kg weight classes
        */}

    if (UserBodyWeight <= 0) return 0;
    let temp = 0;

    const forlbs = 2.20462;
    if (UserBodyWeight <= 59 * forlbs) {
        temp = 59 * forlbs; //doing this here to not have to do it every single time a weight class is displayed
        return Math.trunc(temp * 100) / 100;
    }
    else if (UserBodyWeight <= 66 * forlbs) {
        temp = 66 * forlbs;
        return Math.trunc(temp * 100) / 100;
    }
    else if (UserBodyWeight <= 74 * forlbs) {
        temp = 74 * forlbs;
        return Math.trunc(temp * 100) / 100;
    }
    else if (UserBodyWeight <= 83 * forlbs) {
        temp = 83 * forlbs;
        return Math.trunc(temp * 100) / 100;
    }
    else if (UserBodyWeight <= 93 * forlbs) {
        temp = 93 * forlbs;
        return Math.trunc(temp * 100) / 100;
    }
    else if (UserBodyWeight <= 105 * forlbs) {
        temp = 105 * forlbs;
        return Math.trunc(temp * 100) / 100;
    }
    else if (UserBodyWeight <= 120 * forlbs) {
        temp = 120 * forlbs;
        return Math.trunc(temp * 100) / 100;
    }
    else if (UserBodyWeight > 120) {
        return 300;
    }
    else return 0;
}

function PercentOfWRSquat(lift, weightClass) {

    if (weightClass == 130.07) { //hard coded WC and WRs, since theyre forcibly set & hard coded WRs from the IPF
        return Math.trunc(((lift / 530.21) * 100) * 100) / 100;
    }
    else if (weightClass == 145.5) {
        return Math.trunc(((lift / 607.37) * 100) * 100) / 100;
    }
    else if (weightClass == 163.14) {
        return Math.trunc(((lift / 782.64) * 100) * 100) / 100;
    }
    else if (weightClass == 182.98) {
        return Math.trunc(((lift / 745.16) * 100) * 100) / 100;
    }
    else if (weightClass == 205.02) {
        return Math.trunc(((lift / 784.84) * 100) * 100) / 100;
    }
    else if (weightClass == 231.48) {
        return Math.trunc(((lift / 866.41) * 100) * 100) / 100;
    }
    else if (weightClass == 264.55) {
        return Math.trunc(((lift / 900.58) * 100) * 100) / 100;
    }
    else if (weightClass == 300) {
        return Math.trunc(((lift / 1082.46) * 100) * 100) / 100;
    }

    else return 0;
}

function PercentOfWRBench(lift, weightClass) {

    //2.20462
    let WRbenchInKilos = 0;
    let WRBenchInLbs = 0;
    let toLbs = 2.20462;

    //canonical ex: return Math.trunc(temp * 100) / 100;

    if (weightClass == 130.07) {
        WRbenchInKilos = 171; //doing extra work here to prevent mistakes (better than manually calculated and truncated number)
        WRBenchInLbs = Math.trunc((WRbenchInKilos * toLbs) * 100) / 100; //truncating our converted to lbs WR bench to 2 decimal places

        return Math.trunc(((lift / WRBenchInLbs) * 100) * 100) / 100; //returns the % Eg. 86.55 
    }
    else if (weightClass == 145.5) {
        WRbenchInKilos = 213.5; //clean kilo, manual input goes here
        WRBenchInLbs = Math.trunc((WRbenchInKilos * toLbs) * 100) / 100;

        return Math.trunc(((lift / WRBenchInLbs) * 100) * 100) / 100;
    }
    else if (weightClass == 163.14) {
        WRbenchInKilos = 218.0; //clean kilo, manual input goes here
        WRBenchInLbs = Math.trunc((WRbenchInKilos * toLbs) * 100) / 100;

        return Math.trunc(((lift / WRBenchInLbs) * 100) * 100) / 100;
    }
    else if (weightClass == 182.98) {
        WRbenchInKilos = 219.0; //clean kilo, manual input goes here
        WRBenchInLbs = Math.trunc((WRbenchInKilos * toLbs) * 100) / 100;

        return Math.trunc(((lift / WRBenchInLbs) * 100) * 100) / 100;
    }
    else if (weightClass == 205.02) {
        WRbenchInKilos = 246.0; //clean kilo, manual input goes here
        WRBenchInLbs = Math.trunc((WRbenchInKilos * toLbs) * 100) / 100;

        return Math.trunc(((lift / WRBenchInLbs) * 100) * 100) / 100;
    }
    else if (weightClass == 231.48) {
        WRbenchInKilos = 256.5; //clean kilo, manual input goes here
        WRBenchInLbs = Math.trunc((WRbenchInKilos * toLbs) * 100) / 100;

        return Math.trunc(((lift / WRBenchInLbs) * 100) * 100) / 100;
    }
    else if (weightClass == 264.55) {
        WRbenchInKilos = 266.0; //clean kilo, manual input goes here
        WRBenchInLbs = Math.trunc((WRbenchInKilos * toLbs) * 100) / 100;

        return Math.trunc(((lift / WRBenchInLbs) * 100) * 100) / 100;
    }
    else if (weightClass == 300) {
        WRbenchInKilos = 291.5; //clean kilo, manual input goes here
        WRBenchInLbs = Math.trunc((WRbenchInKilos * toLbs) * 100) / 100;

        return Math.trunc(((lift / WRBenchInLbs) * 100) * 100) / 100;
    }
    else return 0;
}

function PercentOfWRDeadLift(lift, weightClass) {

    let WRDLInKilos = 0; //WR deadlift in kilos
    let WRDLInLbs = 0;
    let toLbs = 2.20462; //useful number to convert to lbs

    if (weightClass == 130.07) {
        WRDLInKilos = 303; //doing extra work here to prevent mistakes (better than manually calculated and truncated number)
        WRDLInLbs = Math.trunc((WRDLInKilos * toLbs) * 100) / 100; //truncating our converted to lbs WR bench to 2 decimal places

        return Math.trunc(((lift / WRDLInLbs) * 100) * 100) / 100; //returns the % Eg. 86.55 
    }
    else if (weightClass == 145.5) {
        WRDLInKilos = 324.5; //clean kilo, manual input goes here
        WRDLInLbs = Math.trunc((WRDLInKilos * toLbs) * 100) / 100;

        return Math.trunc(((lift / WRDLInLbs) * 100) * 100) / 100;
    }
    else if (weightClass == 163.14) {
        WRDLInKilos = 355.5; //clean kilo, manual input goes here
        WRDLInLbs = Math.trunc((WRDLInKilos * toLbs) * 100) / 100;

        return Math.trunc(((lift / WRDLInLbs) * 100) * 100) / 100;
    }
    else if (weightClass == 182.98) {
        WRDLInKilos = 383.5; //clean kilo, manual input goes here
        WRDLInLbs = Math.trunc((WRDLInKilos * toLbs) * 100) / 100;

        return Math.trunc(((lift / WRDLInLbs) * 100) * 100) / 100;
    }
    else if (weightClass == 205.02) {
        WRDLInKilos = 381.5; //clean kilo, manual input goes here
        WRDLInLbs = Math.trunc((WRDLInKilos * toLbs) * 100) / 100;

        return Math.trunc(((lift / WRDLInLbs) * 100) * 100) / 100;
    }
    else if (weightClass == 231.48) {
        WRDLInKilos = 400; //clean kilo, manual input goes here
        WRDLInLbs = Math.trunc((WRDLInKilos * toLbs) * 100) / 100;

        return Math.trunc(((lift / WRDLInLbs) * 100) * 100) / 100;
    }
    else if (weightClass == 264.55) {
        WRDLInKilos = 401.5; //clean kilo, manual input goes here
        WRDLInLbs = Math.trunc((WRDLInKilos * toLbs) * 100) / 100;

        return Math.trunc(((lift / WRDLInLbs) * 100) * 100) / 100;
    }
    else if (weightClass == 300) {
        WRDLInKilos = 411.5; //clean kilo, manual input goes here
        WRDLInLbs = Math.trunc((WRDLInKilos * toLbs) * 100) / 100;

        return Math.trunc(((lift / WRDLInLbs) * 100) * 100) / 100;
    }

    else return 0;
}
