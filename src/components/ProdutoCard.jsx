import React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import { CardActionArea } from '@mui/material'; 


function ProdutoCard({ produto, onAddToCart, onCardClick }) {
  const semEstoque = produto.estoque === 0;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
   
      <CardActionArea onClick={() => onCardClick(produto)} sx={{ flexGrow: 1 }}>
        <CardMedia
          component="img"
          height="160"
          image={produto.imagem_url}
          alt={produto.nome}
          sx={{ objectFit: 'contain', pt: 1 }} 
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {produto.nome}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {produto.descricao}
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" component="p">
        
              {produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </Typography>
            <Chip
              label={semEstoque ? 'Esgotado' : `Estoque: ${produto.estoque}`}
              color={semEstoque ? 'error' : 'success'}
              size="small"
            />
          </Box>
        </CardContent>
      </CardActionArea>
      
      <CardActions>
        <Button
          fullWidth
          variant="contained"
          onClick={() => onAddToCart(produto)}
          disabled={semEstoque}
          sx={{
            backgroundColor: '#EA1D2C',
            color: 'white',
            '&:hover': {
              backgroundColor: '#C81824', 
            },
          }}
        >
          Adicionar
        </Button>
      </CardActions>
    </Card>
  );
}

export default ProdutoCard;