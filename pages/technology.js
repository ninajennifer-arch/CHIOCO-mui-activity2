import { Typography, Box, AppBar, Toolbar, Tabs, Tab } from '@mui/material'
import { useState } from 'react'
import { useRouter } from 'next/router'

const technologies = {
  vehicle: {
    name: "LAUNCH VEHICLE",
    description: "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!",
    image: "/assets/technology/image-launch-vehicle-portrait.jpg"
  },
  spaceport: {
    name: "SPACEPORT", 
    description: "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth's rotation for launch.",
    image: "/assets/technology/image-spaceport-portrait.jpg"
  },
  capsule: {
    name: "SPACE CAPSULE",
    description: "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained.",
    image: "/assets/technology/image-space-capsule-portrait.jpg"
  }
}

export default function Technology() {
  const router = useRouter()
  const [navValue, setNavValue] = useState(3)
  const [currentTech, setCurrentTech] = useState('vehicle')

  const handleNavChange = (event, newValue) => {
    setNavValue(newValue)
    const routes = ['/', '/destination', '/crew', '/technology']
    if (routes[newValue]) router.push(routes[newValue])
  }

  const tech = technologies[currentTech]

  return (
    <Box sx={{
      minHeight: '100vh',
      background: 'url("/assets/technology/background-technology-desktop.jpg") center/cover no-repeat',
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

      <Box sx={{ padding: '76px 0 0 165px', position: 'relative' }}>
        <Typography sx={{
          fontFamily: 'Barlow Condensed',
          fontSize: '28px',
          letterSpacing: '4.72px',
          marginBottom: '137px'
        }}>
          <span style={{ opacity: '0.25', fontWeight: 'bold', marginRight: '28px' }}>03</span>
          SPACE LAUNCH 101
        </Typography>

        <Box sx={{ 
          display: 'flex', 
          alignItems: 'flex-start',
          gap: '80px',
          marginTop: '-40px'
        }}>
          {/* Number Buttons */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '32px', flexShrink: 0 }}>
            {[
              { value: 'vehicle', label: '1' },
              { value: 'spaceport', label: '2' },
              { value: 'capsule', label: '3' }
            ].map((item) => (
              <Box
                key={item.value}
                onClick={() => setCurrentTech(item.value)}
                sx={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: currentTech === item.value ? '#0B0D17' : 'white',
                  backgroundColor: currentTech === item.value ? 'white' : 'transparent',
                  border: '1px solid rgba(255,255,255,0.25)',
                  fontFamily: 'Bellefair',
                  fontSize: '32px',
                  cursor: 'pointer',
                  '&:hover': {
                    border: '1px solid white',
                    backgroundColor: currentTech === item.value ? 'white' : 'rgba(255,255,255,0.1)'
                  }
                }}
              >
                {item.label}
              </Box>
            ))}
          </Box>

          {/* Text Content */}
          <Box sx={{ maxWidth: '470px', flexShrink: 0, marginTop: '40px' }}>
            <Typography sx={{
              fontFamily: 'Barlow Condensed',
              fontSize: '16px',
              letterSpacing: '2.7px',
              color: '#D0D6F9',
              marginBottom: '11px'
            }}>
              THE TERMINOLOGY...
            </Typography>
            
            <Typography sx={{
              fontFamily: 'Bellefair',
              fontSize: '56px',
              marginBottom: '17px',
              textTransform: 'uppercase'
            }}>
              {tech.name}
            </Typography>
            
            <Typography sx={{
              fontFamily: 'Barlow',
              fontSize: '18px',
              color: '#D0D6F9',
              lineHeight: '32px'
            }}>
              {tech.description}
            </Typography>
          </Box>

          {/* Image - Larger and touching margin */}
          <Box sx={{ 
            marginLeft: 'auto',
            marginRight: '0',
            flexShrink: 0,
            marginTop: '-60px'
          }}>
            <Box sx={{
              width: '515px',
              height: '527px'
            }}>
              <img 
                src={tech.image} 
                alt={tech.name}
                style={{ 
                  width: '100%', 
                  height: '100%',
                  objectFit: 'cover'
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
                fontSize: '14px'
              }}>
                Tech Image: {tech.name}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}