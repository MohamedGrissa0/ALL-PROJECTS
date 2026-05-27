import { configureStore } from "@reduxjs/toolkit";
import postSlice from "./Redux/AddPost"
export const store = configureStore(

    {
        reducer : {
            Post : postSlice,
        }
    }
)

