import * as React from 'react';
import PropTypes from 'prop-types';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Badge from '@mui/material/Badge';

function Navbar({ produtosDoCarrinho, onRemoveFromCart, onFinalizePurchase }) {
  const [cartOpen, setCartOpen] = React.useState(false);

  const handleCartToggle = () => {
    setCartOpen((prevState) => !prevState);
  };

  const cartDrawer = (
    <Box sx={{ p: 2, width: 280, display: 'flex', flexDirection: 'column', height: '100%' }}>
       <Typography variant="h6" sx={{ my: 2, textAlign: 'center' }}>
        Seu Carrinho
      </Typography>
      <Divider />
      {produtosDoCarrinho.length === 0 ? (
        <Typography sx={{ p: 2, textAlign: 'center', color: 'text.secondary' }}>
          O carrinho está vazio.
        </Typography>
      ) : (
        <>
          <List sx={{ flexGrow: 1, overflow: 'auto' }}>
            {produtosDoCarrinho.map((produto) => (
              <ListItem key={produto.id} disablePadding>
                <Card sx={{ mb: 1, width: '100%' }}>
                    <CardContent sx={{ pb: 1 }}>
                      <Typography variant="subtitle1" component="div">{produto.nome}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button size="small" color="error" onClick={() => onRemoveFromCart(produto)}>
                        Remover
                      </Button>
                    </CardActions>
                  </Card>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 2 }} />
          
          <Button
            variant="contained"
            fullWidth
            onClick={onFinalizePurchase}
            sx={{
              backgroundColor: '#EA1D2C',
              '&:hover': {
                backgroundColor: '#C81824', 
              },
            }}
          >
            Finalizar Compra
          </Button>
        </>
      )}
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar component="nav" sx={{ backgroundColor: '#EA1D2C' }}>
        <Toolbar>
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1 }}
          >
            Fastmarket
          </Typography>
          <IconButton
            color="inherit"
            aria-label="open cart"
            edge="end"
            onClick={handleCartToggle}
          >
            <Badge badgeContent={produtosDoCarrinho.length} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>
      <nav>
        <Drawer
          anchor="right"
          open={cartOpen}
          onClose={handleCartToggle}
        >
          {cartDrawer}
        </Drawer>
      </nav>
    </Box>
  );
}

Navbar.propTypes = {
  produtosDoCarrinho: PropTypes.array.isRequired,
  onRemoveFromCart: PropTypes.func.isRequired,
  onFinalizePurchase: PropTypes.func.isRequired,
};

export default Navbar;