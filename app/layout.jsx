import React from 'react'
import "../styles/globals.css"
import DiscountAlert from '@/components/DiscountAlert'
import Navbar from '@/components/navbar/Navbar'
import Footer from '@/components/footer/Footer'

function RootLayout({ children }) {
  return (
    <html lang='en'>
      <title>Training Project</title>
        <body>
            <DiscountAlert />
            <Navbar />
            {children}
            <Footer />
        </body>
    </html>
  )
}

export default RootLayout