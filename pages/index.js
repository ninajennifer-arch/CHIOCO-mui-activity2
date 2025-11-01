import { Typography, Box, Button, AppBar, Toolbar, Tabs, Tab } from '@mui/material'
import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Home() {
  const router = useRouter()
  const [value, setValue] = useState(0)

  const handleChange = (event, newValue) => {
    setValue(newValue)
    const routes = ['/', '/destination', '/crew', '/technology']
    if (routes[newValue]) router.push(routes[newValue])
  }

  const handleExploreClick = () => {
    router.push('/destination')
  }

  return (
    <Box sx={{
      minHeight: '100vh',
      background: 'url("/assets/home/background-home-desktop.jpg") center/cover no-repeat',
      backgroundAttachment: 'fixed',
      color: 'white',
      overflow: 'hidden'
    }}>
      {/* Navigation */}
      <AppBar position="static" sx={{ 
        backgroundColor: 'transparent', 
        boxShadow: 'none',
        padding: 0
      }}>
        <Toolbar sx={{ 
          padding: '0 !important',
          minHeight: '96px !important'
        }}>
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            width: '100%',
            position: 'relative'
          }}>
            {/* Logo */}
            <Box sx={{ 
              marginRight: '64px',
              flexShrink: 0,
              paddingLeft: '55px'
            }}>
              <img 
                src="/assets/logo.svg" 
                alt="Space Tourism Logo"
                style={{ 
                  width: '48px', 
                  height: '48px'
                }}
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'block'
                }}
              />
              <Box sx={{
                width: '48px',
                height: '48px',
                backgroundColor: 'white',
                borderRadius: '50%',
                display: 'none'
              }} />
            </Box>
            
            <Box sx={{ 
              flex: 1,
              height: '1px', 
              backgroundColor: 'rgba(255,255,255,0.2)', 
              position: 'relative',
              left: '0',
              zIndex: 1
            }} />
            
            <Tabs 
              value={value} 
              onChange={handleChange} 
              sx={{ 
                height: '96px',
                minHeight: '96px',
                backgroundColor: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(40px)',
                padding: '0 165px 0 123px',
                marginLeft: 'auto'
              }}
            >
              <Tab label="00 HOME" sx={{ 
                color: value === 0 ? 'white' : '#D0D6F9', 
                fontFamily: 'Barlow Condensed', 
                fontSize: '16px', 
                letterSpacing: '2.7px',
                minWidth: 'auto',
                padding: '38px 0',
                margin: '0 12px',
                borderBottom: value === 0 ? '3px solid white' : 'none'
              }} />
              <Tab label="01 DESTINATION" sx={{ 
                color: value === 1 ? 'white' : '#D0D6F9', 
                fontFamily: 'Barlow Condensed', 
                fontSize: '16px', 
                letterSpacing: '2.7px',
                minWidth: 'auto',
                padding: '38px 0',
                margin: '0 12px',
                borderBottom: value === 1 ? '3px solid white' : 'none'
              }} />
              <Tab label="02 CREW" sx={{ 
                color: value === 2 ? 'white' : '#D0D6F9', 
                fontFamily: 'Barlow Condensed', 
                fontSize: '16px', 
                letterSpacing: '2.7px',
                minWidth: 'auto',
                padding: '38px 0',
                margin: '0 12px',
                borderBottom: value === 2 ? '3px solid white' : 'none'
              }} />
              <Tab label="03 TECHNOLOGY" sx={{ 
                color: value === 3 ? 'white' : '#D0D6F9', 
                fontFamily: 'Barlow Condensed', 
                fontSize: '16px', 
                letterSpacing: '2.7px',
                minWidth: 'auto',
                padding: '38px 0',
                margin: '0 12px',
                borderBottom: value === 3 ? '3px solid white' : 'none'
              }} />
            </Tabs>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Box sx={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        padding: '251px 165px 131px 165px',
        marginTop: '40px'
      }}>
        <Box sx={{ maxWidth: '450px' }}>
          <Typography sx={{ 
            fontFamily: 'Barlow Condensed',
            color: '#D0D6F9',
            letterSpacing: '4.72px',
            fontSize: '28px',
            fontWeight: '400'
          }}>
            SO, YOU WANT TO TRAVEL TO
          </Typography>
          <Typography sx={{ 
            fontFamily: 'Bellefair',
            fontSize: '150px',
            margin: '24px 0',
            fontWeight: '400',
            lineHeight: '172px'
          }}>
            SPACE
          </Typography>
          <Typography sx={{ 
            fontFamily: 'Barlow',
            color: '#D0D6F9',
            lineHeight: '32px',
            fontSize: '18px',
            fontWeight: '400'
          }}>
            Let&apos;s face it: if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the
            edge of it. Well sit back, and relax because we&apos;ll give you
            a truly out of this world experience!
          </Typography>
        </Box>
        
        <Button 
          onClick={handleExploreClick}
          sx={{
            width: '274px',
            height: '274px',
            borderRadius: '50%',
            backgroundColor: 'white',
            color: '#0B0D17',
            fontFamily: 'Bellefair',
            fontSize: '32px',
            letterSpacing: '2px',
            fontWeight: '400',
            '&:hover': {
              backgroundColor: 'white',
              boxShadow: '0 0 0 88px rgba(255,255,255,0.1)'
            }
          }}
        >
          EXPLORE
        </Button>
      </Box>
    </Box>
  )
}