import { Typography, Box, AppBar, Toolbar, Tabs, Tab } from '@mui/material'
import { useState } from 'react'
import { useRouter } from 'next/router'

const crewMembers = {
  commander: {
    role: "COMMANDER",
    name: "DOUGLAS HURLEY",
    bio: "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
    image: "/assets/crew/image-douglas-hurley.png"
  },
  specialist: {
    role: "MISSION SPECIALIST", 
    name: "MARK SHUTTLEWORTH",
    bio: "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist.",
    image: "/assets/crew/image-mark-shuttleworth.png"
  },
  pilot: {
    role: "PILOT",
    name: "VICTOR GLOVER",
    bio: "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18.He was a crew member of Expedition 64, and served as a station systems flight engineer.",
    image: "/assets/crew/image-victor-glover.png"
  },
  engineer: {
    role: "FLIGHT ENGINEER",
    name: "ANOUSHEH ANSARI",
    bio: "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space.",
    image: "/assets/crew/image-anousheh-ansari.png"
  }
}

export default function Crew() {
  const router = useRouter()
  const [navValue, setNavValue] = useState(2)
  const [currentCrew, setCurrentCrew] = useState('commander')

  const handleNavChange = (event, newValue) => {
    setNavValue(newValue)
    const routes = ['/', '/destination', '/crew', '/technology']
    if (routes[newValue]) router.push(routes[newValue])
  }

  const crew = crewMembers[currentCrew]

  return (
    <Box sx={{
      minHeight: '100vh',
      background: 'url("/assets/crew/background-crew-desktop.jpg") center/cover no-repeat',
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

      <Box sx={{ 
        padding: '76px 165px 0 165px', 
        position: 'relative', 
        minHeight: 'calc(100vh - 216px)'
      }}>
        <Typography sx={{
          fontFamily: 'Barlow Condensed',
          fontSize: '28px',
          letterSpacing: '4.72px',
          marginBottom: '154px'
        }}>
          <span style={{ opacity: '0.25', fontWeight: 'bold', marginRight: '28px' }}>02</span>
          MEET YOUR CREW
        </Typography>

        <Box sx={{ display: 'flex', height: '500px', position: 'relative' }}>
          {/* Text Content - Left Side */}
          <Box sx={{ 
            width: '50%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            paddingBottom: '94px',
            position: 'relative',
            zIndex: 2
          }}>
            <Typography sx={{
              fontFamily: 'Bellefair',
              fontSize: '32px',
              color: '#D0D6F9',
              opacity: 0.5,
              marginBottom: '15px',
              textTransform: 'uppercase'
            }}>
              {crew.role}
            </Typography>
            
            <Typography sx={{
              fontFamily: 'Bellefair',
              fontSize: '56px',
              marginBottom: '27px',
              textTransform: 'uppercase'
            }}>
              {crew.name}
            </Typography>
            
            <Typography sx={{
              fontFamily: 'Barlow',
              fontSize: '18px',
              color: '#D0D6F9',
              lineHeight: '32px',
              marginBottom: '120px',
              maxWidth: '444px'
            }}>
              {crew.bio}
            </Typography>

            <Box sx={{ display: 'flex', gap: '24px' }}>
              {['commander', 'specialist', 'pilot', 'engineer'].map((crewType) => (
                <Box
                  key={crewType}
                  onClick={() => setCurrentCrew(crewType)}
                  sx={{
                    width: '15px',
                    height: '15px',
                    borderRadius: '50%',
                    backgroundColor: currentCrew === crewType ? 'white' : 'rgba(255,255,255,0.17)',
                    cursor: 'pointer',
                    '&:hover': {
                      backgroundColor: currentCrew === crewType ? 'white' : 'rgba(255,255,255,0.5)'
                    }
                  }}
                />
              ))}
            </Box>
          </Box>

          {/* Image - Right Side - RESIZED */}
          <Box sx={{ 
            width: '50%',
            position: 'relative',
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'flex-end'
          }}>
            <Box sx={{
              width: '450px', // Reduced from 568px
              height: '600px', // Reduced from 712px
              position: 'absolute',
              bottom: 0,
              right: 0,
              zIndex: 1
            }}>
              <img 
                src={crew.image} 
                alt={crew.name}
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
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#D0D6F9',
                fontFamily: 'Barlow',
                fontSize: '14px',
                borderBottom: '1px solid #383B4B'
              }}>
                Crew Image: {crew.name}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}