import * as React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';
import CardMedia from '@mui/material/CardMedia';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
// Ícones para os novos detalhes
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import AllInboxIcon from '@mui/icons-material/AllInbox';

// Cor do iFood para manter o estilo
const IFOOD_RED = '#EA1D2C';

function ProdutoDetalhe({ produto, onClose }) {
  if (!produto) {
    return null;
  }

  return (
    <Dialog open={true} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ m: 0, p: 2, color: IFOOD_RED, fontWeight: 'bold' }}>
        {produto.nome}
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{ position: 'absolute', right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <CardMedia
          component="img"
          height="300"
          image={produto.imagem_url}
          alt={produto.nome}
          sx={{ objectFit: 'contain' }}
        />
        <Typography gutterBottom variant="body1" sx={{ mt: 2 }}>
          {produto.descricao}
        </Typography>
        <Typography variant="h4" color={IFOOD_RED} sx={{ my: 2, fontWeight: 'bold' }}>
          {produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </Typography>
        
        {/* Alérgenos e Selos Dietéticos */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
            {produto.alergenos && (
                <Chip 
                    label={`Contém: ${produto.alergenos.replace(/;/g, ', ')}`} 
                    variant="outlined"
                />
            )}
            {produto.selo_dietetico && (
                <Chip 
                    label={produto.selo_dietetico} 
                    color="success" 
                    variant="outlined"
                />
            )}
        </Box>
        
        {/* Divisor para separar as informações */}
        <Divider sx={{ my: 2 }} />

        {/* NOVAS INFORMAÇÕES DA PLANILHA */}
        <Box>
          <Typography variant="h6" gutterBottom>
            Mais detalhes
          </Typography>
          
          {/* Tempo de Preparo */}
          {produto.tempo_preparo > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
              <AccessTimeIcon sx={{ mr: 1.5, color: 'text.secondary' }} />
              <Typography variant="body2">
                Tempo de preparo: <strong>{produto.tempo_preparo} min</strong>
              </Typography>
            </Box>
          )}

          {/* Informação Nutricional */}
          {produto.informacao_nutr && (
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
              <LocalFireDepartmentIcon sx={{ mr: 1.5, color: 'text.secondary' }} />
              <Typography variant="body2">
                Valor energético: <strong>{produto.informacao_nutr}</strong>
              </Typography>
            </Box>
          )}
            
          {/* Horários Disponíveis */}
          {produto.horarios_disponi && (
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
              <EventAvailableIcon sx={{ mr: 1.5, color: 'text.secondary' }} />
              <Typography variant="body2">
                Disponível: <strong>{produto.horarios_disponi}</strong>
              </Typography>
            </Box>
          )}

          {/* Taxa de Embalagem */}
          {produto.taxas_embalage > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
              <AllInboxIcon sx={{ mr: 1.5, color: 'text.secondary' }} />
              <Typography variant="body2">
                Taxa de embalagem: <strong>{produto.taxas_embalage.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</strong>
              </Typography>
            </Box>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default ProdutoDetalhe;