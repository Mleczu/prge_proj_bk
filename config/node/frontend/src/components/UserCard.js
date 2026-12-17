import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function OutlinedCard({name, location, posts}) {
  return (
    <Box sx={{ minWidth: 275 }}>
      <Card
          variant="outlined"
          name={name}
          location={location}
          posts={posts}
      >
          <CardContent>
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                  Znajomy
              </Typography>
              <Typography variant="h5" component="div">
                  {name}
              </Typography>
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                  Przebywa w
              </Typography>
              <Typography variant="h5" component="div">
                  {location}
              </Typography>
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                  Opublikował
              </Typography>
              <Typography variant="h5" component="div">
                  {posts} postów
              </Typography>
          </CardContent>
          {/*<CardActions>*/}
          {/*    <Button size="small">Learn More</Button>*/}
          {/*</CardActions>*/}
      </Card>
    </Box>
  );
}