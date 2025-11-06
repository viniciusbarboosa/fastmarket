import React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';

function ProdutoCard({ produto, onAddToCart }) {
  const semEstoque = produto.estoque === 0;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="160"
        image={produto.imagem_url}
        alt={produto.nome}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h5" component="div">
          {produto.nome}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {produto.descricao}
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" component="p">
              R$ {produto.preco.toFixed(2)}
            </Typography>
            <Chip
              label={semEstoque ? 'Esgotado' : `Estoque: ${produto.estoque}`}
              color={semEstoque ? 'error' : 'success'}
              size="small"
            />
        </Box>
      </CardContent>
      <CardActions>
        <Button
          fullWidth
          variant="contained"
          onClick={() => onAddToCart(produto)}
          disabled={semEstoque}
        >
          Adicionar ao Carrinho
        </Button>
      </CardActions>
    </Card>
  );
}

export default ProdutoCard;