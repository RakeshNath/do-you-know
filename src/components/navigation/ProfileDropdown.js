import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';

function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="profile-dropdown" ref={dropdownRef}>
      <button
        className="profile-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="User menu"
      >
        {/* Profile Icon SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="10" cy="6" r="3" />
          <path d="M 10 10 C 6.69 10 4 11.79 4 14 L 4 16 L 16 16 L 16 14 C 16 11.79 13.31 10 10 10 Z" />
        </svg>
      </button>

      {isOpen && (
        <div className="profile-dropdown-menu">
          <a href="#profile" className="dropdown-item" onClick={(e) => {
            e.preventDefault();
            setIsOpen(false);
            // Profile navigation will be implemented later
          }}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10" cy="6" r="3" />
              <path d="M 10 10 C 6.69 10 4 11.79 4 14 L 4 16 L 16 16 L 16 14 C 16 11.79 13.31 10 10 10 Z" />
            </svg>
            <span>Profile</span>
          </a>

          <a href="#settings" className="dropdown-item" onClick={(e) => {
            e.preventDefault();
            setIsOpen(false);
            // Settings navigation will be implemented later
          }}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10" cy="10" r="2" />
              <path d="M 10 4 C 9.45 4 9 3.55 9 3 V 1 C 9 0.45 9.45 0 10 0 C 10.55 0 11 0.45 11 1 V 3 C 11 3.55 10.55 4 10 4 Z" />
              <path d="M 10 16 C 9.45 16 9 16.45 9 17 V 19 C 9 19.55 9.45 20 10 20 C 10.55 20 11 19.55 11 19 V 17 C 11 16.45 10.55 16 10 16 Z" />
              <path d="M 16 10 C 16 9.45 16.45 9 17 9 H 19 C 19.55 9 20 9.45 20 10 C 20 10.55 19.55 11 19 11 H 17 C 16.45 11 16 10.55 16 10 Z" />
              <path d="M 4 10 C 4 9.45 3.55 9 3 9 H 1 C 0.45 9 0 9.45 0 10 C 0 10.55 0.45 11 1 11 H 3 C 3.55 11 4 10.55 4 10 Z" />
            </svg>
            <span>Settings</span>
          </a>

          <button
            className="dropdown-item"
            onClick={handleLogout}
            type="button"
          >
            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M 3 2 H 9 V 0 H 3 C 1.35 0 0 1.35 0 3 V 17 C 0 18.65 1.35 20 3 20 H 9 V 18 H 3 V 2 Z" />
              <path d="M 18.6 10.5 L 14.2 14.9 C 13.9 15.2 13.9 15.7 14.2 16 C 14.5 16.3 15 16.3 15.3 16 L 20.6 10.7 C 20.9 10.4 20.9 9.9 20.6 9.6 L 15.3 4.3 C 15 4 14.5 4 14.2 4.3 C 13.9 4.6 13.9 5.1 14.2 5.4 L 18.6 9.8 H 9 V 11.8 H 18.6 V 10.5 Z" />
            </svg>
            <span>Logout</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default ProfileDropdown;
