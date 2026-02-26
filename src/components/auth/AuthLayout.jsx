import { Leaf, Moon, Sun, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import './Auth.css';

export default function AuthLayout({ children, heading, subtitle }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="auth-page">
      {/* Top action bar */}
      <div className="auth-top-bar">
        <Link to="/" className="auth-home-link">
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>
        <button className="auth-theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>

      {/* ---- Left branding panel ---- */}
      <div className="auth-branding">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />

        <div className="auth-branding-content">
          <div className="auth-branding-logo">
            <Leaf />
            <span>EventFlex</span>
          </div>
          <h2>Your Premium Event Marketplace</h2>
          <p>
            Discover, organize, and manage world-class events with the power of
            a next-generation platform built for creators and attendees alike.
          </p>
        </div>
      </div>

      {/* ---- Right form panel ---- */}
      <div className="auth-form-panel">
        <div className="auth-form-card">
          {heading && <h1>{heading}</h1>}
          {subtitle && <p className="auth-subtitle">{subtitle}</p>}
          {children}
        </div>
      </div>
    </div>
  );
}
