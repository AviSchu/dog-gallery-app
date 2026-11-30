import { useState, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Favorites from './components/Favorites';
import Home from './components/Home';
import Gallery from './components/Gallery';
import Users from './components/Users';
import UserProfile from './components/UserProfile';
import NavBar from './components/NavBar';

import './App.css';

function App() {
    const [currentUser, setCurrentUser] = useState(() => {
        const savedUser = localStorage.getItem('currentUser');
        return savedUser ? JSON.parse(savedUser) : null;
    });
    const [selectedUser, setSelectedUser] = useState(() => {
        const savedSelectedUser = localStorage.getItem('selectedUser');
        return savedSelectedUser ? JSON.parse(savedSelectedUser) : null;
    });

    useEffect(() => {
        if (currentUser) {
            localStorage.setItem(
                'currentUser',
                JSON.stringify(currentUser)
            );
        } else {
            localStorage.removeItem('currentUser');
        }
    }, [currentUser]);

    useEffect(() => {
        if (selectedUser) {
            localStorage.setItem(
                'selectedUser',
                JSON.stringify(selectedUser)
            );
        } else {
            localStorage.removeItem('selectedUser');
        }
    }, [selectedUser]);

    return <>
        <BrowserRouter>
            <NavBar
                currentUser={currentUser}
                setCurrentUser={setCurrentUser}
                setSelectedUser={setSelectedUser}
            />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/gallery" element={<Gallery currentUser={currentUser} />} />
                <Route path="/gallery/:breed" element={<Gallery currentUser={currentUser} />} />
                <Route path="/favorites" element={<Favorites currentUser={currentUser} setCurrentUser={setCurrentUser}/>}/>
                <Route path="/users" element={<Users setSelectedUser={setSelectedUser} />} />
                <Route path="/users/:user_id" element={<UserProfile currentUser={currentUser} selectedUser={selectedUser} />} />
            </Routes>
        </BrowserRouter>
    </>
}

export default App;
