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

        {/*&& renders the <p> if the condition is met*/}
        {bwAsNumber > 100 && bwAsNumber < 250 && <p>your weight is over 100 lbs and under 250 look: {bwAsNumber}</p>}

        </>
    )
}
