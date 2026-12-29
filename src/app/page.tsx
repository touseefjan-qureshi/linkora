import AuthModal from '@/components/auth/AuthModal'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import HomePageClient from '@/components/home/HomePageClient'
import Navbar from '@/components/Navbar'
import { LogIn } from 'lucide-react'
import React from 'react'

function page() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Footer/>
      
      <AuthModal/>
    </div>
  )
}

export default page
