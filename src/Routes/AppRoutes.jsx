import React from 'react'
import { Routes, Route } from "react-router-dom";
import Hero from "../Pages/Hero";
import About from "../Pages/About";
import Consultancy from "../Pages/Consultancy";
import Blog from "../Pages/Blog";
import Contact from "../Pages/Contact";
import Gallery from "../Pages/Gellery";
import Courses from "../Pages/Courses"
import { ThemeProvider} from "../context/ThemeContext"
import AdminLogin from "../Features/AdminLogin";
import Dashboard from "../Features/Dashboard";
import Messages from "../Features/Messages";
import Analytics from "../Features/Analytics";
import Settings from "../Features/Settings";

export default function 
() {
  return (
    <div>
        <ThemeProvider>
        
              <Routes>
                <Route path="/" element={<Hero />} />
                <Route path="/about" element={<About />} />
                <Route path="/Courses" element={<Courses/>}/>
                <Route path="/contact" element={<Contact />} />
                <Route path="/Gallery" element={<Gallery />} />
                <Route path="/consultancy" element={<Consultancy />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/admin-login" element={<AdminLogin />} />
        
          
              
                <Route path="/admin/dashboard" element={<Dashboard />} />
                <Route path="/admin/messages" element={<Messages />} />
                <Route path="/admin/analytics" element={<Analytics />} />
                <Route path="/admin/settings" element={<Settings />} />
              </Routes>
              </ThemeProvider>
    </div>
  )
}
