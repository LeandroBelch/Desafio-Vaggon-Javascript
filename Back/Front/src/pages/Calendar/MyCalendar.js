import React, { useState, useEffect } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'moment/locale/pt-br';
import api from '../../services/api';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './MyCalendar.css';

moment.locale('pt-br');
const localizer = momentLocalizer(moment);

const MyCalendar = () => {
  const [eventos, setEventos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  
  // Estado para o formulário de novo agendamento
  const [novoEvento, setNovoEvento] = useState({
    nome: '',
    descricao: '',
    inicio: '',
    fim: ''
  });

  useEffect(() => {
    carregarAtividades();
  }, []);

  // --- FUNÇÕES DE API ---

  const carregarAtividades = async () => {
    try {
      const response = await api.get('/atividades');
      const eventosFormatados = response.data.map(atv => ({
        id: atv._id || atv.id,
        title: atv.nome,
        start: new Date(atv.inicio),
        end: new Date(atv.fim),
        desc: atv.descricao
      }));
      setEventos(eventosFormatados);
    } catch (error) {
      console.error("Erro ao buscar", error);
    }
  };

  const handleCriarAgendamento = async (e) => {
    e.preventDefault();
    try {
      // Envia para o backend (POST /atividades)
      await api.post('/atividades', novoEvento);
      
      alert('Agendamento criado com sucesso!');
      setShowModal(false);     // Fecha modal
      carregarAtividades();    // Recarrega lista para aparecer no calendário
      
      // Limpa form
      setNovoEvento({ nome: '', descricao: '', inicio: '', fim: '' });
      
    } catch (error) {
      alert('Erro ao criar: ' + (error.response?.data?.msg || 'Erro desconhecido'));
    }
  };

  // --- FUNÇÕES DO CALENDÁRIO ---

  // Disparado quando clica/arrasta num slot vazio
  const handleSelectSlot = ({ start, end }) => {
    setNovoEvento({
      ...novoEvento,
      // Formata a data para o input HTML (YYYY-MM-DDTHH:mm)
      inicio: moment(start).format('YYYY-MM-DDTHH:mm'),
      fim: moment(end).format('YYYY-MM-DDTHH:mm')
    });
    setShowModal(true);
  };

  const handleSelectEvent = (event) => {
    alert(`📅 ${event.title}\n📝 ${event.desc}\n⏰ ${moment(event.start).format('HH:mm')} - ${moment(event.end).format('HH:mm')}`);
  };

  // Atualiza os inputs do modal
  const handleChange = (e) => {
    setNovoEvento({ ...novoEvento, [e.target.name]: e.target.value });
  };

  return (
    <div className="calendar-page">
      <header className="calendar-header">
        <h1>Gestão de Agendamentos</h1>
        <button onClick={() => {
            localStorage.removeItem('token');
            window.location.href = '/';
        }} className="btn-logout">Sair</button>
      </header>

      <div className="calendar-container">
        <Calendar
          localizer={localizer}
          events={eventos}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 500 }}
          selectable={true} // Habilita seleção
          onSelectSlot={handleSelectSlot} // Ao selecionar vazio
          onSelectEvent={handleSelectEvent} // Ao clicar em evento existente
          messages={{
            next: "Próximo", previous: "Anterior", today: "Hoje",
            month: "Mês", week: "Semana", day: "Dia", showMore: total => `+${total} mais`
          }}
        />
      </div>

      {/* --- MODAL DE CADASTRO --- */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Novo Agendamento</h3>
            <form onSubmit={handleCriarAgendamento}>
              <div className="form-group">
                <label>Título</label>
                <input 
                  type="text" name="nome" 
                  value={novoEvento.nome} onChange={handleChange} required 
                  placeholder="Ex: Reunião React"
                />
              </div>
              
              <div className="form-group">
                <label>Descrição</label>
                <textarea 
                  name="descricao" 
                  value={novoEvento.descricao} onChange={handleChange} 
                  placeholder="Detalhes da atividade..."
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Início</label>
                  <input 
                    type="datetime-local" name="inicio" 
                    value={novoEvento.inicio} onChange={handleChange} required 
                  />
                </div>
                <div className="form-group">
                  <label>Fim</label>
                  <input 
                    type="datetime-local" name="fim" 
                    value={novoEvento.fim} onChange={handleChange} required 
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" onClick={() => setShowModal(false)} className="btn-cancel">Cancelar</button>
                <button type="submit" className="btn-save">Salvar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyCalendar;