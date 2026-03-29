import React from 'react';
import heroBG from './assets/hero.webp';
import { AppBar, Toolbar, Typography, Button, Container, Box, Card, CardContent, Grid } from '@mui/material';



export default function App() {
  return (
    <Box sx={{
      minHeight: '100vh', width: '100vw', 
       background:"radial-gradient(circle at top, #0f3c4c 0%, #081f29 70%)",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat', color: '#111010ff'
    }}>

      <AppBar position="static" sx={{ background: 'rgb(255, 242, 254)' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' , color: 'rgb(4, 4, 4)'}}>
            The Learning Portal
          </Typography>
          <Button color="inherit" variant="outlined" sx={{ ml: 2, borderColor: '#000000ff', color: 'rgb(4, 4, 4)' }}>Logout</Button>
        </Toolbar>
      </AppBar>


      <Container maxWidth="md" sx={{ textAlign: 'center', py: 12 }}>
        <Typography variant="h2" sx={{ fontWeight: '700', mb: 2,color: "white" }}>
          Welcome to the Learning Portal
        </Typography>
     
      </Container>


      <Container maxWidth="lg" sx={{ pb: 10 }}>
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} md={5}>
            <Card sx={{ background: 'white', backdropFilter: 'blur(6px)', borderRadius: '15px' }}>
              <CardContent sx={{ textAlign: 'center', py: 10, px: 3 }}>
                <Typography variant="h3" sx={{ fontWeight: 600 }}>CCW</Typography>
                <Typography sx={{ my: 2, fontSize: '1rem' }}>Comprehensive preparation for CCW exams withtest series.</Typography>
                <Button variant="contained" sx={{ mt: 2, background: '#fff', color: '#000', fontWeight: 600, fontSize: '1.5rem' }}>
                  Explore CCW</Button>
                  
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={5}>
            <Card sx={{ background: 'white', backdropFilter: 'blur(6px)', borderRadius: '15px' }}>
              <CardContent sx={{ textAlign: 'center', py: 10, px: 3 }}>
                <Typography variant="h3" sx={{ fontWeight: 600 }}>GATE</Typography>
                <Typography sx={{ my: 2, fontSize: '1rem' }}>Crack GATE with test series designed for excellence.</Typography>
                <Button variant="contained" sx={{ mt: 2, background: '#fff', color: '#000', fontWeight: 600, fontSize: '1.5rem' }}>Explore GATE</Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
