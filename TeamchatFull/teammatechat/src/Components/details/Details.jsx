import React from 'react'
import "./Details.css"
import { auth } from '../../lib/firebase'

export default function Details() {
  return (
    <div className='details'>
      <div className="user">
        <img src='./avatar.png' alt='' />
        <h2>Joe Dne</h2>
        <p>Lorem ipsum dolor sit amet.</p>
      </div>
      <div className="info">
        <div className="option">
          <div className="title">
            <span>Chat Settings</span>
            <img src='./arrowUp.png' alt='' />

          </div>
        </div>
        <div className="option">
          <div className="title">
            <span>Privacy & help</span>
            <img src='./arrowUp.png' alt='' />

          </div>
        </div>
        <div className="option">
          <div className="title">
            <span>Shared photos</span>
            <img src='./arrowUp.png' alt='' />
          </div>
          <div className="photos">
            <div className="photoItem">
              <div className="photoDetail">
                <img src='https://images.pexels.com/photos/842711/pexels-photo-842711.jpeg?auto=compress&cs=tinysrgb&w=600' alt='' />
                <span>photo_2024.png</span>
              </div>

              <img src='download.png' className='icon' alt='' />

            </div>
            <div className="photoItem">
              <div className="photoDetail">
                <img src='https://images.pexels.com/photos/842711/pexels-photo-842711.jpeg?auto=compress&cs=tinysrgb&w=600' alt='' />
                <span>photo_2024.png</span>
              </div>

              <img src='download.png' className='icon' alt='' />

            </div>
            <div className="photoItem">
              <div className="photoDetail">
                <img src='https://images.pexels.com/photos/842711/pexels-photo-842711.jpeg?auto=compress&cs=tinysrgb&w=600' alt='' />
                <span>photo_2024.png</span>
              </div>

              <img src='download.png' className='icon' alt='' />

            </div>
            <div className="photoItem">
              <div className="photoDetail">
                <img src='https://images.pexels.com/photos/842711/pexels-photo-842711.jpeg?auto=compress&cs=tinysrgb&w=600' alt='' />
                <span>photo_2024.png</span>
              </div>

              <img src='download.png' className='icon' alt='' />

            </div> 
          </div>
        </div>
        <div className="option">
          <div className="title">
            <span>Shared files</span>
            <img src='./arrowUp.png' alt='' />

          </div>
        </div>
        <button>Block User</button>
        <button className='logout' onClick={()=>auth.signOut()}>Logout</button>

      </div>
    </div>
  )
}
