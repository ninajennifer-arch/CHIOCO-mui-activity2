import { useState } from 'react'
import { Grid, Typography, Tabs, Tab, Box, AppBar, Toolbar } from '@mui/material'
import { useRouter } from 'next/router'

const destinations = {
  moon: {
    name: "MOON",
    description: "See our planet as you've never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you're there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
    distance: "384,400 KM",
    travelTime: "3 DAYS",
    image: "/assets/destination/image-moon.png"
  },
  mars: {
    name: "MARS",
    description: "Don't forget to pack your hiking boots. You'll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It's two and a half times the size of Everest!",
    distance: "225 MIL. KM", 
    travelTime: "9 MONTHS",
    image: "/assets/destination/image-mars.png"
  },
  europa: {
    name: "EUROPA",
    description: "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover's dream. With an icy surface, it's perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.",
    distance: "628 MIL. KM",
    travelTime: "3 YEARS",
    image: "/assets/destination/image-europa.png"
  },
  titan: {
    name: "TITAN", 
    description: "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of the Rings of Saturn.",
    distance: "1.6 BIL. KM",
    travelTime: "7 YEARS",
    image: "/assets/destination/image-titan.png"
  }
}

export default function Destination() {
  const router = useRouter()
  const [navValue, setNavValue] = useState(1)
  const [currentDestination, setCurrentDestination] = useState('moon')

  const handleNavChange = (event, newValue) => {
    setNavValue(newValue)
    const routes = ['/', '/destination', '/crew', '/technology']
    if (routes[newValue]) router.push(routes[newValue])
  }

  const destination = destinations[currentDestination]

  return (
    <Box sx={{
      minHeight: '100vh',
      background: 'url("/assets/destination/background-destination-desktop.jpg") center/cover no-repeat',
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
              value={navValue} 
              onChange={handleNavChange} 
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
                color: navValue === 0 ? 'white' : '#D0D6F9', 
                fontFamily: 'Barlow Condensed', 
                fontSize: '16px', 
                letterSpacing: '2.7px',
                minWidth: 'auto',
                padding: '38px 0',
                margin: '0 12px',
                borderBottom: navValue === 0 ? '3px solid white' : 'none'
              }} />
              <Tab label="01 DESTINATION" sx={{ 
                color: navValue === 1 ? 'white' : '#D0D6F9', 
                fontFamily: 'Barlow Condensed', 
                fontSize: '16px', 
                letterSpacing: '2.7px',
                minWidth: 'auto',
                padding: '38px 0',
                margin: '0 12px',
                borderBottom: navValue === 1 ? '3px solid white' : 'none'
              }} />
              <Tab label="02 CREW" sx={{ 
                color: navValue === 2 ? 'white' : '#D0D6F9', 
                fontFamily: 'Barlow Condensed', 
                fontSize: '16px', 
                letterSpacing: '2.7px',
                minWidth: 'auto',
                padding: '38px 0',
                margin: '0 12px',
                borderBottom: navValue === 2 ? '3px solid white' : 'none'
              }} />
              <Tab label="03 TECHNOLOGY" sx={{ 
                color: navValue === 3 ? 'white' : '#D0D6F9', 
                fontFamily: 'Barlow Condensed', 
                fontSize: '16px', 
                letterSpacing: '2.7px',
                minWidth: 'auto',
                padding: '38px 0',
                margin: '0 12px',
                borderBottom: navValue === 3 ? '3px solid white' : 'none'
              }} />
            </Tabs>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Destination Content */}
      <Box sx={{ 
        padding: '76px 165px 118px 165px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <Typography sx={{
          fontFamily: 'Barlow Condensed',
          fontSize: '28px',
          letterSpacing: '4.72px',
          marginBottom: '64px',
          alignSelf: 'flex-start'
        }}>
          <span style={{ opacity: '0.25', fontWeight: 'bold', marginRight: '28px' }}>01</span>
          PICK YOUR DESTINATION
        </Typography>

        <Grid container spacing={12} alignItems="center" justifyContent="center">
          <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box sx={{
              width: '445px',
              height: '445px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <img 
                src={destination.image} 
                alt={destination.name}
                style={{ 
                  width: '100%', 
                  height: '100%',
                  objectFit: 'contain'
                }}
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'flex'
                }}
              />
              <Box sx={{
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#D0D6F9',
                fontFamily: 'Barlow',
                fontSize: '14px'
              }}>
                Image: {destination.name}
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12} md={6} sx={{ 
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center'
          }}>
            <Tabs 
              value={currentDestination}
              onChange={(e, v) => setCurrentDestination(v)}
              sx={{ 
                marginBottom: '37px',
                '& .MuiTabs-indicator': { 
                  backgroundColor: 'white',
                  height: '3px'
                }
              }}
            >
              <Tab value="moon" label="MOON" sx={{ 
                color: '#D0D6F9', 
                fontFamily: 'Barlow Condensed', 
                fontSize: '16px', 
                letterSpacing: '2.7px',
                minWidth: 'auto',
                padding: '0 20px',
                '&.Mui-selected': { color: 'white' }
              }} />
              <Tab value="mars" label="MARS" sx={{ 
                color: '#D0D6F9', 
                fontFamily: 'Barlow Condensed', 
                fontSize: '16px', 
                letterSpacing: '2.7px',
                minWidth: 'auto',
                padding: '0 20px',
                '&.Mui-selected': { color: 'white' }
              }} />
              <Tab value="europa" label="EUROPA" sx={{ 
                color: '#D0D6F9', 
                fontFamily: 'Barlow Condensed', 
                fontSize: '16px', 
                letterSpacing: '2.7px',
                minWidth: 'auto',
                padding: '0 20px',
                '&.Mui-selected': { color: 'white' }
              }} />
              <Tab value="titan" label="TITAN" sx={{ 
                color: '#D0D6F9', 
                fontFamily: 'Barlow Condensed', 
                fontSize: '16px', 
                letterSpacing: '2.7px',
                minWidth: 'auto',
                padding: '0 20px',
                '&.Mui-selected': { color: 'white' }
              }} />
            </Tabs>

            <Typography sx={{
              fontFamily: 'Bellefair',
              fontSize: '100px',
              marginBottom: '14px',
              textTransform: 'uppercase'
            }}>
              {destination.name}
            </Typography>

            <Typography sx={{
              fontFamily: 'Barlow',
              fontSize: '18px',
              color: '#D0D6F9',
              marginBottom: '54px',
              borderBottom: '1px solid #383B4B',
              paddingBottom: '54px',
              lineHeight: '32px',
              maxWidth: '444px'
            }}>
              {destination.description}
            </Typography>

            <Grid container spacing={4}>
              <Grid item xs={6}>
                <Typography sx={{ 
                  fontFamily: 'Barlow Condensed', 
                  color: '#D0D6F9', 
                  marginBottom: '12px', 
                  fontSize: '14px', 
                  letterSpacing: '2.36px' 
                }}>
                  AVG. DISTANCE
                </Typography>
                <Typography sx={{ 
                  fontFamily: 'Bellefair', 
                  fontSize: '28px',
                  textTransform: 'uppercase'
                }}>
                  {destination.distance}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography sx={{ 
                  fontFamily: 'Barlow Condensed', 
                  color: '#D0D6F9', 
                  marginBottom: '12px', 
                  fontSize: '14px', 
                  letterSpacing: '2.36px' 
                }}>
                  EST. TRAVEL TIME
                </Typography>
                <Typography sx={{ 
                  fontFamily: 'Bellefair', 
                  fontSize: '28px',
                  textTransform: 'uppercase'
                }}>
                  {destination.travelTime}
                </Typography>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Box>
  )
}