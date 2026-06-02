import React from "react";
import{BrowserRouter as Router, Routes,Route, Navigate, NavLink}from 'react-router-dom';
import CreatePost from "./pages/CreatePost";
import Feed from "./pages/Feed";
const App=()=>{
  return (
    <Router>
      <div className="app-shell">
        <header className="topbar">
          <div className="brand-block">
            <span className="brand-dot" aria-hidden="true"></span>
            <h1 className="brand-title">PixelDrop</h1>
          </div>

          <nav className="topbar-nav" aria-label="Main navigation">
            <NavLink to="/create-image" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Create
            </NavLink>
            <NavLink to="/feed" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Feed
            </NavLink>
          </nav>
        </header>

        <main className="page-content">
          <Routes>
            <Route path="/" element={<Navigate to="/create-image" replace />} />
            <Route path="/create-image" element={<CreatePost/>}/>
            <Route path="/feed" element={<Feed/>}/>
            <Route path="*" element={<Navigate to="/create-image" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}
export default App;