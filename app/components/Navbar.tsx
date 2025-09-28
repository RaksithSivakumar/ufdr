'use client'

import { useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="navbar">
      <div className="navbar-left">
        <div className="search-container">
          <input 
            type="text" 
            placeholder="Search cases, evidence, or ask AI..." 
            className="search-input"
          />
        </div>
      </div>

      <div className="navbar-right">
        <button 
          className="theme-toggle"
          onClick={toggleTheme}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        
        <div className="user-profile">
          <div className="user-avatar">
            <div className="avatar-initial">F</div>
          </div>
          <div className="user-info">
            <div className="user-name">Franklin</div>
            <div className="user-role">Super admin</div>
          </div>
        </div>
      </div>
    </div>
  )
}
