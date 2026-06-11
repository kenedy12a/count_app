import { useState } from 'react';
import './index.css';

function App() {
    const [count, setCount] = useState(0);
    return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-8">
            <label className="text-9xl">{ count }</label>
            <div className="">
                <button onClick={() => {setCount(count - 1)}} className="p-4 w-40 text-white rounded-md bg-blue-900 hover:bg-blue-700 mx-3">
                    Decrease
                </button>
                <button onClick={() => {setCount(0)}} className="p-4 w-40 text-white rounded-md bg-red-600 hover:bg-red-500 mx-3">
                    Reset
                </button>
                <button onClick={() => setCount(count + 1)} className="p-4 w-40 text-white rounded-md bg-green-700 hover:bg-green-500 mx-3">
                    Increase
                </button>
            </div>
        </div>
    );
}

export default App;
