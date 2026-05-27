import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addLike, addPost, deletePost } from './Redux/AddPost';

export default function Post() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const items = useSelector((state) => state.Post.items);

  const addaPost = (e) => {
    e.preventDefault();
    const id = Date.now();
    const body = { id, title, author, content, like: 0 }; // Setting initial like count as 0
    dispatch(addPost(body));
    setTitle('');
    setAuthor('');
    setContent('');
  };

  const Delete = (item) => {
    dispatch(deletePost(item));
  };

  return (
    <div className='text-center h-full w-full bg-red-300'>
      <h1 className='pt-8 text-white text-5xl'>Add A Post</h1>
      <form onSubmit={addaPost} className='mt-10 flex items-center flex-col justify-between'>
        <input type='text' required placeholder='title' value={title} onChange={(e) => setTitle(e.target.value)} className='p-3 rounded my-4' />
        <input type='text' required placeholder='author' value={author} onChange={(e) => setAuthor(e.target.value)} className='p-3 rounded my-4' />
        <input type='text' required placeholder='content' value={content} onChange={(e) => setContent(e.target.value)} className='p-3 rounded my-4' />
        <button type='submit'>Add a Post</button>
      </form>
      <div>
        <table className='mt-10 w-full table-auto'>
          <thead>
            <tr>
              <th className='border'>ID</th>
              <th className='border'>Title</th>
              <th className='border'>Author</th>
              <th className='border'>Content</th>
              <th className='border'>Actions</th>
              <th className='border'>Like</th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? (
              items.map((item, index) => (
                <tr key={index}>
                  <td className='border px-4 py-2'>{index}</td>
                  <td className='border px-4 py-2'>{item.title}</td>
                  <td className='border px-4 py-2'>{item.author}</td>
                  <td className='border px-4 py-2'>{item.content}</td>
                  <td className='border px-4 py-2'>
                    <button onClick={() => Delete(item)} className='bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded'>
                      Delete
                    </button>
                  </td>
                  <td className='border px-4 py-2'>
                    <button onClick={() => dispatch(addLike(item))} className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>
                      Like
                    </button>
                    <span className='ml-2'>{item.like}</span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className='text-center'>Empty</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
