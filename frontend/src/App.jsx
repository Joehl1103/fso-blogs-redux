import { useState,useEffect } from "react";
import BlogDisplay from "./components/Blogs/BlogDisplay";
import Blog from './components/Blogs/Blog'
import Home from "./components/Home/index"
import LoginForm from "./components/Login/index";
import { useSelector, useDispatch } from 'react-redux'
import { setLoggedinUserState, logoutAndClearLoggedinUser } from "./reducers/loggedinUserSlice"
import { Routes, Route, Navigate } from 'react-router-dom'
import { initializeUsers } from "./reducers/usersSlice";
import { initializeBlogs } from "./reducers/blogSlice";
import UserView from './components/Users/UserView'
import User from './components/Users/User'
import RootRedirect from "./components/Routes/RootRedirect";
import ProtectedRoute from "./components/Routes/ProtectedRoute";
import { setToken } from "./reducers/tokenSlice";
import Nav from './components/Nav'
import Footer from './components/Footer'
import { Box, Theme, Section, Container, Flex } from "@radix-ui/themes"

export const NAV_MODE = {
    LOG_IN: "loggedIn",
    LOG_OUT: "loggedOut"
}

const App = () => {
    const [appearance,setAppearance] = useState("light")
    const loggedinUser = useSelector(state => state.loggedinUser)
    const dispatch = useDispatch()

    useEffect(() => {
        const loggedInUser = window.localStorage.getItem("loggedinUser")
        if (loggedInUser) {
            const loggedInUserParsed = JSON.parse(loggedInUser)
            dispatch(setLoggedinUserState(loggedInUserParsed))
            dispatch(setToken(loggedInUserParsed.token))
        } else {
            dispatch(logoutAndClearLoggedinUser())
        }
        dispatch(initializeUsers())
        dispatch(initializeBlogs())
    }, [appearance]);

    return (
        <Theme
                appearance={appearance}
                accentColor="bronze"
            >
            <Flex direction="column" p="0" m="0" style={{ minHeight: "100vh" }}>
                <Section position="sticky" top="0" height="4em" padding="1em" size="1" py="2" px="2" style={{  zIndex: 10, background: "var(--accent-4)" }} >
                    {loggedinUser.token.length === 0 ?
                        (<Nav 
                            mode={NAV_MODE.LOG_OUT} 
                            appearance={appearance} 
                            setAppearance={setAppearance}/>) :
                        (<Nav 
                            mode={NAV_MODE.LOG_IN} 
                            loggedinUser={loggedinUser} 
                            appearance={appearance}
                            setAppearance={setAppearance}/>)
                    }
                </Section>
                <Section flexGrow="1" mx="2" style={{ display: "flex", flexDirection: "column"}}>
                    <Routes>
                        <Route path="/" element={<RootRedirect loggedinUser={loggedinUser}/>}/>
                        <Route path="/login" element={loggedinUser.token.length === 0 ? <LoginForm/> : <Navigate to="/home"/>}/>
                        <Route path="/home" element={
                            <ProtectedRoute loggedinUser={loggedinUser}>
                                <Home/>
                            </ProtectedRoute>
                        }/>
                        <Route path="/blogs" element={
                            <ProtectedRoute loggedinUser={loggedinUser}>
                                <BlogDisplay /> 
                            </ProtectedRoute>
                        }/>
                        <Route path="/blogs/:id" element={
                            <ProtectedRoute loggedinUser={loggedinUser}>
                                <Blog loggedinUser={loggedinUser}/>
                            </ProtectedRoute>
                        }/>
                        <Route path="/users" element={
                            <ProtectedRoute loggedinUser={loggedinUser}>
                                <UserView/>
                            </ProtectedRoute>
                        }/>
                        <Route path="/users/:id" element={
                            <ProtectedRoute loggedinUser={loggedinUser}>
                                <User/>
                            </ProtectedRoute>
                        }/>
                    </Routes>
                </Section>
                <Section align="center" justify="center" py="2em" style={{ background: "var(--accent-3)"}}>
                    <Footer/>
                </Section>
            </Flex>
        </Theme>
    )
}

export default App;
