import { Container, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <Container maxWidth="md">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          textAlign: 'center',
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom>
          Bem-vindo ao Todo List App
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Gerencie suas tarefas de forma simples e eficiente
        </Typography>
        <Button
          component={Link}
          to="/todos"
          variant="contained"
          size="large"
          sx={{ mt: 4 }}
        >
          Ver Minhas Tarefas
        </Button>
      </Box>
    </Container>
  );
};

export default HomePage;
