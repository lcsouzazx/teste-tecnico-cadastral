import React, { useState } from 'react';

export default function App() {
  const [telaAtiva, setTelaAtiva] = useState('home'); 
  const [modo, setModo] = useState('list'); 
  const [selecionado, setSelecionado] = useState(null as any);
  const [form, setForm] = useState({} as any);

  // Dados iniciais com IDs sequenciais
  const [clientes, setClientes] = useState([
    { id: 1, nome: 'Afonso', sobrenome: 'teste', email: 'afonso@targetwork.com.br', data: '23/03/2021 15:13:31', ativo: true },
    { id: 2, nome: 'teste', sobrenome: 'criação', email: 'teste@teste.com', data: '23/03/2021 17:44:27', ativo: true },
    { id: 3, nome: 'Fulano', sobrenome: 'De Tal', email: 'fulano@gmail.com', data: '23/03/2021 17:45:06', ativo: true }
  ]);

  const [produtos, setProdutos] = useState([
    { id: 101, clienteNome: 'Afonso', nome: 'Chocolate', valor: 100.00, disponivel: true, clienteId: 1 },
    { id: 102, clienteNome: 'Afonso', nome: 'Banana', valor: 95.00, disponivel: true, clienteId: 1 }
  ]);

  const navegar = (tela: string) => { 
    setTelaAtiva(tela); 
    setModo('list'); 
    setSelecionado(null); 
  };

  const handleEdit = (item: any, tipo: string) => {
    setTelaAtiva(tipo);
    setSelecionado(item);
    setForm(item);
    setModo('edit');
  };

  const handleDelete = (id: number, tipo: string) => {
    if (window.confirm("Deseja realmente excluir?")) {
      if (tipo === 'clientes') setClientes(clientes.filter(c => c.id !== id));
      else setProdutos(produtos.filter(p => p.id !== id));
    }
  };

  const salvar = (e: React.FormEvent) => {
    e.preventDefault();
    const agora = new Date().toLocaleString('pt-BR');
    
    if (telaAtiva === 'clientes') {
      const proximoId = clientes.length > 0 ? Math.max(...clientes.map(c => c.id)) + 1 : 1;
      const itemFinal = { 
        ...form, 
        id: selecionado ? selecionado.id : proximoId, 
        data: selecionado ? selecionado.data : agora 
      };
      if (selecionado) setClientes(clientes.map(c => c.id === selecionado.id ? itemFinal : c));
      else setClientes([...clientes, itemFinal]);
    } else {
      const proximoId = produtos.length > 0 ? Math.max(...produtos.map(p => p.id)) + 1 : 101;
      const clienteEncontrado = clientes.find(c => c.id == form.clienteId);
      const itemFinal = { 
        ...form, 
        id: selecionado ? selecionado.id : proximoId, 
        clienteNome: clienteEncontrado ? clienteEncontrado.nome : 'N/A' 
      };
      if (selecionado) setProdutos(produtos.map(p => p.id === selecionado.id ? itemFinal : p));
      else setProdutos([...produtos, itemFinal]);
    }
    setModo('list');
  };

  const navStyle: React.CSSProperties = { background: '#222', color: '#fff', padding: '10px 20px', display: 'flex', gap: '25px', alignItems: 'center' };
  const linkStyle: React.CSSProperties = { color: '#007bff', cursor: 'pointer', textDecoration: 'none', background: 'none', border: 'none', padding: 0, fontSize: '14px' };
  const tableHeaderStyle: React.CSSProperties = { borderBottom: '2px solid #dee2e6', textAlign: 'left', padding: '12px', fontWeight: 'bold' };

  return (
    <div style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', color: '#333' }}>
      <nav style={navStyle}>
        <span style={{ fontSize: '18px', marginRight: '10px' }}>Cadastro</span>
        <span onClick={() => navegar('home')} style={{cursor:'pointer', color: telaAtiva === 'home' ? '#fff' : '#999'}}>Home</span>
        <span onClick={() => navegar('clientes')} style={{cursor:'pointer', color: telaAtiva === 'clientes' ? '#fff' : '#999'}}>Clientes</span>
        <span onClick={() => navegar('produtos')} style={{cursor:'pointer', color: telaAtiva === 'produtos' ? '#fff' : '#999'}}>Produtos</span>
      </nav>

      <div style={{ padding: '30px' }}>
        {telaAtiva === 'home' ? (
          <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1 style={{ fontWeight: 'normal' }}>Bem-vindo</h1>
            <p style={{ color: '#666' }}>Utilize o menu superior para gerenciar Clientes e Produtos.</p>
          </div>
        ) : modo === 'list' ? (
          <>
            <h1 style={{ fontWeight: 'normal', marginBottom: '10px' }}>Index</h1>
            <button onClick={() => {setModo('edit'); setSelecionado(null); setForm({});}} style={linkStyle}>Create New</button>
            
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
              <thead>
                <tr>
                  {telaAtiva === 'clientes' ? (
                    <>
                      <th style={tableHeaderStyle}>Código</th>
                      <th style={tableHeaderStyle}>Nome</th>
                      <th style={tableHeaderStyle}>Sobrenome</th>
                      <th style={tableHeaderStyle}>E-mail</th>
                      <th style={tableHeaderStyle}>Data Cadastro</th>
                      <th style={tableHeaderStyle}>Ativo</th>
                    </>
                  ) : (
                    <>
                      <th style={tableHeaderStyle}>Nome (Cliente)</th>
                      <th style={tableHeaderStyle}>Nome (Produto)</th>
                      <th style={tableHeaderStyle}>Valor</th>
                      <th style={tableHeaderStyle}>Disponível</th>
                    </>
                  )}
                  <th style={tableHeaderStyle}></th>
                </tr>
              </thead>
              <tbody>
                {telaAtiva === 'clientes' ? clientes.map(item => (
                  <tr key={`c-${item.id}`} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px' }}>{item.id}</td>
                    <td style={{ padding: '12px' }}>{item.nome}</td>
                    <td style={{ padding: '12px' }}>{item.sobrenome}</td>
                    <td style={{ padding: '12px' }}><a href={`mailto:${item.email}`} style={{color: '#007bff', textDecoration: 'none'}}>{item.email}</a></td>
                    <td style={{ padding: '12px' }}>{item.data}</td>
                    <td style={{ padding: '12px' }}><input type="checkbox" checked={item.ativo} disabled /></td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>
                      <button onClick={() => handleEdit(item, 'clientes')} style={linkStyle}>Edit</button> | <button style={linkStyle}>Details</button> | <button onClick={() => handleDelete(item.id, 'clientes')} style={linkStyle}>Delete</button>
                    </td>
                  </tr>
                )) : produtos.map(item => (
                  <tr key={`p-${item.id}`} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px' }}>{item.clienteNome}</td>
                    <td style={{ padding: '12px' }}>{item.nome}</td>
                    <td style={{ padding: '12px' }}>{item.valor.toLocaleString('pt-br', {minimumFractionDigits: 2})}</td>
                    <td style={{ padding: '12px' }}><input type="checkbox" checked={item.disponivel} disabled /></td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>
                      <button onClick={() => handleEdit(item, 'produtos')} style={linkStyle}>Edit</button> | <button style={linkStyle}>Details</button> | <button onClick={() => handleDelete(item.id, 'produtos')} style={linkStyle}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : (
          <div style={{ maxWidth: '500px', marginTop: '20px' }}>
            <h3>{selecionado ? 'Editar' : 'Novo'} {telaAtiva}</h3>
            <form onSubmit={salvar}>
              <input placeholder="Nome" value={form.nome || ''} required style={{ width: '100%', padding: '8px', marginBottom: '10px' }} onChange={e => setForm({...form, nome: e.target.value})} />
              {telaAtiva === 'clientes' ? (
                <>
                  <input placeholder="Sobrenome" value={form.sobrenome || ''} required style={{ width: '100%', padding: '8px', marginBottom: '10px' }} onChange={e => setForm({...form, sobrenome: e.target.value})} />
                  <input placeholder="E-mail" value={form.email || ''} type="email" required style={{ width: '100%', padding: '8px', marginBottom: '10px' }} onChange={e => setForm({...form, email: e.target.value})} />
                  <label><input type="checkbox" checked={form.ativo || false} onChange={e => setForm({...form, ativo: e.target.checked})} /> Ativo</label>
                </>
              ) : (
                <>
                  <input placeholder="Valor" type="number" step="0.01" value={form.valor || ''} required style={{ width: '100%', padding: '8px', marginBottom: '10px' }} onChange={e => setForm({...form, valor: e.target.value})} />
                  <select value={form.clienteId || ''} required style={{ width: '100%', padding: '8px', marginBottom: '10px' }} onChange={e => setForm({...form, clienteId: e.target.value})}>
                    <option value="">Selecione o Cliente...</option>
                    {clientes.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
                  </select>
                  <label><input type="checkbox" checked={form.disponivel || false} onChange={e => setForm({...form, disponivel: e.target.checked})} /> Disponível</label>
                </>
              )}
              <div style={{marginTop: '15px'}}>
                <button type="submit" style={{ background: '#007bff', color: '#fff', border: 'none', padding: '10px 20px', cursor: 'pointer' }}>Salvar</button>
                <button type="button" onClick={() => setModo('list')} style={{ marginLeft: '10px', padding: '10px', cursor: 'pointer' }}>Cancelar</button>
              </div>
            </form>
          </div>
        )}
      </div>
      <footer style={{ padding: '20px 30px', fontSize: '14px', color: '#666', borderTop: '1px solid #eee' }}>
        © 2021 - TW Cadastro
      </footer>
    </div>
  );
}