import React,{useEffect} from 'react';

import {Navigate, useNavigate, useRoutes} from 'react-router-dom'

//Pages list 

import Dashboard from './components/dashboard/Dashboard';
import Login from './components/auth/Login';
import Signup  from './components/auth/Signup';
import Profile from './components/user/Profile';
import CreateRepo from './components/repo/CreateRepo';
import Layout from './components/Layout';


//Auth context 
import { useAuth } from './authContext';
const ProjectRoutes =()=>{
    // this is used to get the current user and set the current user in the auth context
    const { currentUser, setCurrentUser } = useAuth();
    const navigate = useNavigate();

    useEffect(()=>{
        const userIdFromStorage = localStorage.getItem('userId');
        if (userIdFromStorage && !currentUser) {
            setCurrentUser(userIdFromStorage);
        }

        const publicPaths = ['/auth', '/login', '/signup'];
        if (!userIdFromStorage && !publicPaths.includes(window.location.pathname)) {
            navigate('/auth');
        }
        if (userIdFromStorage && publicPaths.includes(window.location.pathname)) {
            navigate('/dashboard');
        }
    }, [currentUser, setCurrentUser, navigate]);

    let element = useRoutes([
        {
            path:'/',
            element:<Navigate to='/dashboard' replace />
        },
        {
            element:<Layout />,
            children: [
              {
                path:'/dashboard',
                element:<Dashboard/>
              },
              {
                path:'/profile',
                element:<Profile/>
              },
              {
                path:'/create',
                element:<CreateRepo/>
              }
            ]
        },
        {
            path:'/auth',
            element:<Login/>
        },
        {
            path:'/login',
            element:<Login/>
        },
        {
            path:'/signup',
            element:<Signup/>
        },
        {
            path:'*',
            element:<Navigate to='/auth' replace />
        }
    ]);

    return element;

}

export default ProjectRoutes;