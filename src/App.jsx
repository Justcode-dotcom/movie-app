import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import {
  HomeOutlined,
  VideoCameraOutlined,
  UserOutlined
} from '@ant-design/icons'
import { Layout, Menu, Button } from 'antd'
import './App.css'
import Footer from './Footer'
import MoviesPage from './Movies/Movies'
import MoviesList from './MoviesList/MoviesList'
import Profile from './Profile/Profile'
import NotFoundPage from './NotFoundPage'
import Logo from './assets/logo.png'

const { Header, Sider, Content } = Layout

const navIcons = [HomeOutlined, VideoCameraOutlined, UserOutlined]
const navRoutes = ['/', '/allMovies', '/profile']
const navLabels = ['Home', 'Movies', 'About']

// Custom component to handle active menu items
const CustomMenu = () => {
  const location = useLocation();
  
  return (
    <Menu
      mode="inline"
      selectedKeys={[navRoutes.findIndex(route => route === location.pathname).toString()]}
      style={{ height: '100%', borderRight: 0, backgroundColor: 'black'}}
    >
      {navIcons.map((Icon, idx) => (
        <Menu.Item 
          key={idx.toString()} 
          icon={<Icon />} 
          style={{ 
            color: '#fff',
            // Apply gradient background only for active item
            ...(location.pathname === navRoutes[idx] ? {
              background: 'linear-gradient(135deg, #43cea2 0%, #185a9d 100%)',
              color: 'black',
              fontWeight: 'bold'
            } : {})
          }}
        >
          <Link to={navRoutes[idx]}>{navLabels[idx]}</Link>
        </Menu.Item>
      ))}
    </Menu>
  );
};

// Logo component with redirect functionality
const LogoWithRedirect = () => {
  const navigate = useNavigate();
  
  const handleLogoClick = () => {
    navigate('/');
  };
  
  return (
    <div 
      onClick={handleLogoClick}
      style={{ 
        display: 'flex', 
        alignItems: 'center', 
        cursor: 'pointer' 
      }}
    >
      <img src={Logo} className='logo-img' alt="Watcher Logo" />
      <h2 className='logo-txt'>Watcher</h2>
    </div>
  );
};

export default function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 545)
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 900)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 545)
      setIsDesktop(window.innerWidth > 900)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // bottom nav for mobile (kept global)
  const [showBottomNav, setShowBottomNav] = useState(false)
  useEffect(() => {
    if (!isMobile) {
      setShowBottomNav(false)
      return
    }
    const handleScroll = () => setShowBottomNav(window.scrollY > 90)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isMobile])

  return (
    <BrowserRouter>
      <Layout style={{ minHeight: '100vh' }}>
        {/* Full width header */}
        <Header className='global-header'>
          <LogoWithRedirect />
        </Header>
        <Layout>
          {/* Permanent Sider only on desktop (>900px) */}
          {isDesktop && (
            <Sider width={200} style={{ 
              background: '#000',
              height: '100vh',
              position: 'fixed',
              top: 64,  // height of your Header (default AntD Header = 64px)
              left: 0,
            }}>
              <CustomMenu />
            </Sider>
          )}

          {/* Main Content */}
          <Layout style={{ marginLeft: isDesktop ? 200 : 0 }}>
            <Content className='global-content'>
              <Routes>
                <Route path="/" element={<MoviesPage />} />
                <Route path="/allMovies" element={<MoviesList />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Content>
          </Layout>
        </Layout>
      </Layout>

      {/* bottom nav for mobile (global) */}
      {isMobile && showBottomNav && (
        <div
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            width: '100%',
            background: '#001529',
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            height: 56,
            zIndex: 200,
          }}
        >
          {navIcons.map((Icon, idx) => (
            <Link 
              key={idx} 
              to={navRoutes[idx] || '/'} 
              style={{ 
                color: '#fff', 
                fontSize: 24,
                // Apply gradient background for active item in mobile nav
                ...(window.location.pathname === navRoutes[idx] ? {
                  background: 'linear-gradient(135deg, #43cea2 0%, #185a9d 100%)',
                  color: 'black',
                  borderRadius: '50%',
                  padding: '8px',
                  fontWeight: 'bold'
                } : {})
              }}
            >
              <Icon style={{ fontSize: 24 }} />
            </Link>
          ))}
        </div>
      )}
      <Footer />
    </BrowserRouter>
  )
}