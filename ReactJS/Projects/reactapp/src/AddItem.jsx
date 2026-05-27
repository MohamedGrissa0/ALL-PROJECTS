import React, { useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';

export default function AddItem({ handleSumbit, newitem, setnewitem }) {
    const inputref = useRef(null);

    const handleButtonClick = (e) => {
        e.preventDefault();
        inputref.current.focus();
    };

    return (
        <form className='flex justify-around items-center py-4' onSubmit={handleSumbit}>
            <label className="mr-2">Add Item</label>
            <div className="flex items-center">
                <input
                    required
                    id="add"
                    type='text'
                    placeholder='add item'
                    className="px-2 py-1 border rounded-md"
                    value={newitem}
                    onChange={(e) => setnewitem(e.target.value)}
                    ref={inputref}
                />
                <button type='submit' onClick={handleButtonClick}>
                    <FontAwesomeIcon
                        icon={faPlus}
                        className="m-4 bg-red-400 p-2 rounded-lg text-white text-lg"
                    />
                </button>
            </div>
        </form>
    );
}
