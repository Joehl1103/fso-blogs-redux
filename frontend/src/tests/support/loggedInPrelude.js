import { configureStore } from "@reduxjs/toolkit"
import blogReducer from "../../reducers/blogSlice"
import blogInfoReducer from "../../reducers/blogInfoSlice"
import loggedinUserReducer from "../../reducers/loggedinUserSlice"
import usersReducer from "../../reducers/usersSlice"
import tokenReducer from "../../reducers/tokenSlice"

export function loggedInPrelude(){
     const loggedInUser = {
                token: "test-token",
                username: "testuser",
                name: "Test User",
                id: "user-id",
            }

     localStorage.setItem("loggedinUser", JSON.stringify(loggedInUser))

     return configureStore({
        reducer: {
            blogs: blogReducer,
            blogInfo: blogInfoReducer,
            loggedinUser: loggedinUserReducer,
            users: usersReducer,
            token: tokenReducer,
        },
        preloadedState: {
        loggedinUser: loggedInUser,
        token: `Bearer ${loggedInUser.token}`,
        },
    })
}
