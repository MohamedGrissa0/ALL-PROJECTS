import React from 'react';

export default function SeachItem({ search, setsearch, searchF }) {
  return (
    <div className="my-4 w-full flex items-center justify-center">
      <form onSubmit={searchF} className="flex items-center">
        <input
          type='text'
          placeholder='Search'
          value={search}
          onChange={(e) => { setsearch(e.target.value) }}
          className="border rounded-l p-2"
        />
        <button className="bg-blue-500 text-white rounded-r px-4 py-2 hover:bg-blue-600" type="submit">Search</button>
      </form>
    </div>
  );
}
