import { Link, useLocation } from 'react-router-dom';
import { Home, FileText, Mail } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/blogs', label: 'Blog Generator', icon: FileText },
    { path: '/emails', label: 'Email Campaigns', icon: Mail },
  ];

  return (
    <nav style={{
      background: 'white',
      borderBottom: '1px solid #e2e8f0',
      padding: '1rem 2rem',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: '#3b82f6'
        }}>
          ContentGenie
        </div>
        
        <div style={{ display: 'flex', gap: '2rem' }}>
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                textDecoration: 'none',
                color: location.pathname === path ? '#3b82f6' : '#6b7280',
                background: location.pathname === path ? '#eff6ff' : 'transparent',
                transition: 'all 0.2s'
              }}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;