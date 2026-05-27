import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increment, dincrement, reset, incrementbyvalue } from './CounterSlice';

export default function Counter() {
    const count = useSelector((state) => state.counter.count);
    const dispatch = useDispatch();
    const [value, setValue] = useState(0);



    return (
        <div className="p-4 text-center">
            <p className="text-7xl font-bold mb-4">
                <span className="border-4 p-4">{count}</span>
            </p>
            <div className="flex items-center justify-center space-x-4">
                <button
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    onClick={() => {
                        dispatch(increment());
                    }}
                >
                    +
                </button>
                <button
                    className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                    onClick={() => {
                        dispatch(dincrement());
                    }}
                >
                    -
                </button>
                <button
                    className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded"
                    onClick={() => {
                        dispatch(reset());
                    }}
                >
                    Reset
                </button>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    dispatch(incrementbyvalue(Number(value)));
                    setTimeout(() => {
                        setValue(0);
                    }, 0);
                }}>
                    <input
                        type='number'
                        onChange={(e) => { setValue(parseInt(e.target.value)) }}
                        value={value}
                    />
                    <button type='submit'>Add</button>
                </form>
            </div>
        </div>
    );
}
