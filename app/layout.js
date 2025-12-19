import 'bootstrap-icons/font/bootstrap-icons.css'
import '../src/index.css'
import '../src/App.css'
import { PrivacyPolicyProvider } from '../src/components/contextProviders/PrivacyPolicyContext'
import NavBar from '../src/components/coreComponents/NavBar'
import Footer from '../src/components/coreComponents/Footer'

export const metadata = {
  title: 'TuDivorcioInteligenteDemo',
  description: 'TuDivorcioInteligenteDemo - Sample legal guidance UI for showcase purposes.',
  icons: {
    icon: '/images/showcase-mark.svg',
    apple: '/images/showcase-mark.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: 'Montserrat, sans-serif' }}>
        <PrivacyPolicyProvider>
          <div className='bg-gray-700'>
            <NavBar />
            {children}
            <Footer />
          </div>
        </PrivacyPolicyProvider>
      </body>
    </html>
  )
}
