import React, { useState } from 'react'
import "./AdddUser.css"
import { toast } from 'react-toastify'
import { arrayUnion, collection, doc, getDoc, getDocs, query, serverTimestamp, setDoc, updateDoc, where } from 'firebase/firestore'
import { db } from '../../../../lib/firebase'
import { useUserStore } from '../../../../lib/userStore'
export default function AdddUser() {
  const { currentUser } = useUserStore()
  const [user, setuser] = useState(null)
  const handleSearch = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const username = formData.get('username')
    try {
      const userRef = collection(db, "users")
      const q = query(userRef, where("username", "==", username))
      const querySnapchat = await getDocs(q) //returns an array that why docs
      if (!querySnapchat.empty) {
        setuser(querySnapchat.docs[0].data())  //first user esmo akak
      }

    } catch (err) {
      toast.err(err.message)

    }
  }
  const handleAdd = async () => {
    const chatRef = collection(db, "chats")
    const userchatRef = collection(db, "userchats")
    try {
      const newChatRef = doc(chatRef)
      await setDoc(newChatRef, { createdAt: serverTimestamp(), messages: [] })
      await updateDoc(doc(userchatRef,user.id),{
          chats:arrayUnion({
            chatId : newChatRef.id,
            lastmessage :"",
            receiverId : currentUser.id,
            updatedAt:Date.now()
          })
      })
      await updateDoc(doc(userchatRef,currentUser.id),{
        chats:arrayUnion({
          chatId : newChatRef.id,
          lastmessage :"",
          receiverId : user.id,
          updatedAt:Date.now()
        })
    })

    } catch (error) {
      toast.error(error.message)
    }
  }
  return (
    <div className='addUser'>

      <form onSubmit={handleSearch}>
        <input type="text" placeholder='Username' name="username" id="" />
        <button>Search</button>
      </form>
      {user && <div className='user'>
        <div className="detail">
          <img src={user.avatar || "./avatar.png"} alt="" />
          <span>{user.username}</span>
        </div>
        <button onClick={handleAdd}>Add User</button>

      </div>}




    </div>
  )
}
