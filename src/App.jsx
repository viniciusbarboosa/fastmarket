import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProdutoCard from './components/ProdutoCard';
import ProdutoDetalhe from './components/ProdutoDetalhe';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import CircularProgress from '@mui/material/CircularProgress';
import Swal from 'sweetalert2'; // Biblioteca para alertas bonitos

const GOOGLE_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/1xu29wPJfbZep4kOraJq4ANNnvBzANlKMLKoaK7ERRCs/export?format=csv&gid=1927074546';

function parseCSV(text) {
  const lines = text.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  const rows = [];

  for (let i = 1; i < lines.length; i++) {
    const row = {};
    const values = lines[i].split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);

    if (values.length === headers.length) {
      for (let j = 0; j < headers.length; j++) {
        let value = values[j].trim();
        //REMOVER ASPAS PRA STRING VIM SEM
        if (value.startsWith('"') && value.endsWith('"')) {
          value = value.slice(1, -1);
        }
        row[headers[j]] = value;
      }
      rows.push(row);
    }
  }
  return rows;
}


function App() {
  const [todosOsProdutos, setTodosOsProdutos] = useState([]);
  const [produtosDisponiveis, setProdutosDisponiveis] = useState([]);
  const [carrinho, setCarrinho] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  useEffect(() => {
    fetch(GOOGLE_SHEET_CSV_URL)
      .then(response => response.text())
      .then(csvText => {
        const produtos = parseCSV(csvText);
        
        const produtosFormatados = produtos.map(p => ({
            ...p,
            id: p.id, 
             preco: Number(String(p.preco).replace(',', '.')), //pra formatar vindo do excel
            estoque: p.estoque && p.estoque.toLowerCase() === 'ilimitado' ? 'ilimitado' : Number(p.estoque),
            tempo_preparo: Number(p.tempo_preparo),
            informacao_nutr: p.informacao_nutr,
            horarios_disponi: p.horarios_disponi,
            taxas_embalage: Number(String(p.taxas_embalage).replace(',', '.')),
        }));
        
        const produtosValidos = produtosFormatados.filter(p => !isNaN(p.preco));
        
        setTodosOsProdutos(produtosValidos);
        setProdutosDisponiveis(produtosValidos);
        setCarregando(false);
      })
      .catch(error => {
        console.error("ERRO AO BUSCA PLANILHA:", error);
        setCarregando(false);
      });
  }, []);

  const handleAddToCart = (produtoAdicionado) => {
    setCarrinho((prevCarrinho) => [...prevCarrinho, produtoAdicionado]);
    setProdutosDisponiveis((prevProdutos) =>
      prevProdutos.filter((p) => p.id !== produtoAdicionado.id)
    );
  };

  const handleRemoveFromCart = (produtoRemovido) => {
    setCarrinho((prevCarrinho) =>
      prevCarrinho.filter((p) => p.id !== produtoRemovido.id)
    );

    setProdutosDisponiveis((prevProdutos) => [produtoRemovido, ...prevProdutos]);
  };

  const handleFinalizePurchase = () => {
    Swal.fire({
      title: 'Compra Realizada',
      text: 'Obrigado por comprar.',
      icon: 'success',
      confirmButtonText: 'OK'
    }).then(() => {
      setCarrinho([]); //ESVAZIA O ARRAY DO CARRINHO
      setProdutosDisponiveis(todosOsProdutos); //RESETA A LISTA
    });
  };
  
  const handleAbrirDetalhes = (produto) => {
    setProdutoSelecionado(produto);
  };

  const handleFecharDetalhes = () => {
    setProdutoSelecionado(null);
  };

  if (carregando) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Carregando cardápio...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ backgroundColor: '#f4f6f8', minHeight: '100vh' }}>
      <Navbar
        produtosDoCarrinho={carrinho}
        onRemoveFromCart={handleRemoveFromCart}
        onFinalizePurchase={handleFinalizePurchase} 
      />
      <Container component="main" sx={{ py: 3 }}>
        <Toolbar /> {/* Espaçamento para não ficar atrás da Navbar */}
        <Typography variant="h4" component="h1" gutterBottom>
          Nosso Cardápio
        </Typography>
        {produtosDisponiveis.length > 0 ? (
          <Grid container spacing={4}>
            {produtosDisponiveis.map((produto) => (
              <Grid item key={produto.id} xs={12} sm={6} md={4}>
                <ProdutoCard
                  produto={produto}
                  onAddToCart={handleAddToCart}
                  onCardClick={handleAbrirDetalhes} 
                />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Typography>Todos os produtos foram adicionados ao carrinho!</Typography>
        )}
      </Container>

      <ProdutoDetalhe
        produto={produtoSelecionado}
        onClose={handleFecharDetalhes}
      />
    </Box>
  );
}

export default App;