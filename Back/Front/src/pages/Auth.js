// src/pages/Auth/Auth.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './Auth.css'; // O CSS estará logo abaixo

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    nome: '', // Necessário apenas para registro
    email: '',
    senha: ''
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Define a rota com base na escolha do usuário
    const endpoint = isLogin ? '/login' : '/registrar';

    try {
      // Envia os dados para o backend
      const response = await api.post(endpoint, formData);

      if (isLogin) {
        // Se for login, salva o token e vai para o calendário
        // Supondo que o backend retorne { token: "..." } ou { user: { token: "..." } }
        const token = response.data.token || response.data.user?.token; 
        
        if (token) {
          localStorage.setItem('token', token);
          navigate('/calendario');
        } else {
          alert('Token não recebido. Verifique o backend.');
        }
      } else {
        // Se for registro
        alert('Conta criada com sucesso! Faça login.');
        setIsLogin(true);
      }

    } catch (error) {
      console.error(error);
      alert('Erro: ' + (error.response?.data?.msg || 'Falha na requisição'));
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{isLogin ? 'Acessar Sistema' : 'Criar Conta'}</h2>
        
        <form onSubmit={handleSubmit}>
          {/* Campo Nome só aparece no registro */}
          {!isLogin && (
            <div className="input-group">
              <label>Nome</label>
              <input 
                type="text" 
                name="nome" 
                onChange={handleChange} 
                required={!isLogin} 
              />
            </div>
          )}

          <div className="input-group">
            <label>E-mail</label>
            <input 
              type="email" 
              name="email" 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="input-group">
            <label>Senha</label>
            <input 
              type="password" 
              name="senha" 
              onChange={handleChange} 
              required 
            />
          </div>

          <button type="submit" className="btn-primary">
            {isLogin ? 'Entrar' : 'Cadastrar'}
          </button>
        </form>

        <button className="btn-link" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Não tem conta? Registre-se' : 'Já tenho conta. Login'}
        </button>
      </div>
    </div>
  );
};

export default Auth;