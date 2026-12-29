'use client'
import React, { useState } from 'react'
import AuthModal from '../auth/AuthModal'
import Navbar from '../Navbar';
import Hero from '../Hero';
import Footer from '../Footer';





function HomePageClient() {

  const [IsAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const onLogin = () => {
    setAuthMode("login");
    setIsAuthOpen(true);
  };
  const onSignup = () => {
    setAuthMode("signup");
    setIsAuthOpen(true);
  };
  const closeAuth = () => {

    setIsAuthOpen(false);
  };

  return (
    <div>
      <Navbar onLogin={onLogin} onSignup={onSignup} />
      {IsAuthOpen && (
        <AuthModal
         onClose={closeAuth }
           mode={authMode}
    
            onLogin={onLogin}
             onSignup={onSignup} />
      )}
      <Hero onGetStarted={onLogin}/>
      <Footer/>

    </div>
  )
}

export default HomePageClient
