import React, { useEffect, useRef, useState } from 'react';
import "./Chat.css";
import EmojiPicker from 'emoji-picker-react';
import { arrayUnion, doc, getDoc, onSnapshot, updateDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useChatStore } from '../../lib/chatStore';
import { toast } from 'react-toastify';
import { useUserStore } from '../../lib/userStore';

export default function Chat() {
    const [open, setOpen] = useState(false);
    const [text, setText] = useState("");
    const [chat, setChat] = useState();
    const { currentUser } = useUserStore();
    const { chatId, user } = useChatStore();

    const endRef = useRef(null);
    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, []);


    useEffect(() => {
        const unSub = onSnapshot(doc(db, 'chats', chatId), (res) => {
            setChat(res.data())

        })
        return () => { unSub() }
    }, [chatId])
    console.log(chat)

    const handleEmoji = (e) => {
        setText((prevText) => prevText + e.emoji);
    }


    const handleSend = async () => {
        if (text === "") return;
    
        try {
            console.log(chatId);
            await updateDoc(doc(db, "chats", chatId), {
                messages: arrayUnion({
                    senderId: currentUser.id,
                    text,
                    createdAt: new Date() // Changed 'createAt' to 'createdAt'
                })
            });
    
            const userIDs = [currentUser.id, user.id];
    
            for (const id of userIDs) {
                const userChatRef = doc(db, "userchats", id);
                const userChatsSnapshot = await getDoc(userChatRef);
    
                if (userChatsSnapshot.exists()) {
                    const userChatData = userChatsSnapshot.data();
    
                    const chatIndex = userChatData.chats.findIndex(c => c.chatId === chatId); 
    
                    if (chatIndex !== -1) { 
                        userChatData.chats[chatIndex].lastmessage = text;
                        userChatData.chats[chatIndex].isSeen = id === currentUser.id;
                        userChatData.chats[chatIndex].updatedAt = Date.now();
                    } else {
                        toast.error("Chat index not found.");
                    }
    
                    await updateDoc(userChatRef, {
                        chats: userChatData.chats
                    });
                }
            }
        } catch (err) {
            toast.error(err.message);
        }
    };
    


    console.log(chat)

    return (
        <div className='chat'>
            <div className="top">
                <div className="user">
                    <img src='./avatar.png' alt='' />
                    <div className="texts">
                        <span>Grissa Med</span>
                        <p>Lorem ipsum dolor sit amet?</p>
                    </div>
                </div>
                <div className="icons">
                    <img src='./phone.png' alt='' />
                    <img src='./video.png' alt='' />
                    <img src='./info.png' alt='' />
                </div>
            </div>
            <div className="center">

            {chat?.messages.map((msg) => (
    msg.senderId === currentUser.id ? (
        <div className="message own" key={msg?.createdAt}>
            <div className="texts">
                {msg.img && <img src={msg.img} alt=''/>}
                <p>{msg.text}</p>
                <span>1 min ago</span>
            </div>
        </div>
    ) : (
        <div className="message" key={msg?.createdAt}>
            <div className="texts">
                {msg.img && <img src={msg.img} alt=''/>}
                <p>{msg.text}</p>
                <span>1 min ago</span>
            </div>
        </div>
    )
))}





                <div ref={endRef}>

                </div>
            </div>
            <div className="bottom">
                <div className="icons">
                    <img src='./img.png' alt='' />
                    <img src='./camera.png' alt='' />
                    <img src='./mic.png' alt='' />
                </div>
                <input
                    type='text'
                    placeholder='Type a message ...'
                    onChange={(e) => setText(e.target.value)}
                    value={text}
                />
                <div className="emoji">
                    <img src='./emoji.png' alt='' onClick={() => setOpen(!open)} />
                    <div className="picker">
                        <EmojiPicker open={open} onEmojiClick={handleEmoji} />

                    </div>
                </div>
                <button className='sendbutton' onClick={handleSend}>Send</button>
            </div>
        </div>
    )
}
