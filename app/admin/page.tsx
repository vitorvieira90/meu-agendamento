import { LayoutDashboard, Calendar, DollarSign, Users, Settings, LogOut } from "lucide-react";

export default function AdminDashboard() {
  return (
    // MUDANÇA: Fundo cinza bem clarinho (quase branco) para destacar os cards brancos
    <div className="flex min-h-screen bg-gray-50">
      
      {/* 1. MENU LATERAL (MANTIVE ESCURO PARA CONTRASTE PROFISSIONAL) */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-gray-800">
          Admin Painel
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="flex items-center gap-3 p-3 bg-blue-600 rounded-lg text-white">
            <LayoutDashboard size={20} />
            Visão Geral
          </a>
          <a href="#" className="flex items-center gap-3 p-3 text-gray-400 hover:bg-gray-800 rounded-lg transition">
            <Calendar size={20} />
            Agenda
          </a>
          <a href="#" className="flex items-center gap-3 p-3 text-gray-400 hover:bg-gray-800 rounded-lg transition">
            <DollarSign size={20} />
            Financeiro
          </a>
          <a href="#" className="flex items-center gap-3 p-3 text-gray-400 hover:bg-gray-800 rounded-lg transition">
            <Settings size={20} />
            Configurações
          </a>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button className="flex items-center gap-3 text-red-400 hover:text-red-300 transition">
            <LogOut size={20} />
            Sair
          </button>
        </div>
      </aside>

      {/* 2. ÁREA PRINCIPAL (BRANCA/CLARA) */}
      <main className="flex-1 p-8 text-gray-900">
        
        {/* Título Preto para aparecer no fundo branco */}
        <h1 className="text-3xl font-bold mb-8 text-black">Olá, Prestador</h1>

        {/* CARD DE DINHEIRO (BRANCO) */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-500 font-medium">Receita Total (Mês)</h3>
            <div className="p-2 bg-green-100 rounded-full">
              <DollarSign className="text-green-600" size={24} />
            </div>
          </div>
          <p className="text-4xl font-extrabold text-gray-900">R$ 12.450,00</p>
          <span className="text-sm text-green-600 font-medium">+15% que o mês passado</span>
        </div>

        {/* DOIS CARDS (MEIO) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Card Esquerda */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <Users size={24} />
              </div>
              <div>
                <p className="text-sm text-blue-600 font-bold uppercase">Serviços Pagos</p>
                <p className="text-2xl font-bold text-gray-900">142</p>
              </div>
            </div>
          </div>

          {/* Card Direita */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-purple-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
                <Calendar size={24} />
              </div>
              <div>
                <p className="text-sm text-purple-600 font-bold uppercase">Agendados Hoje</p>
                <p className="text-2xl font-bold text-gray-900">8</p>
              </div>
            </div>
          </div>
        </div>

        {/* LISTA DE AGENDAMENTOS */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-bold text-gray-800">Últimos Agendamentos</h3>
          </div>
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
              <tr>
                <th className="p-4">Cliente</th>
                <th className="p-4">Serviço</th>
                <th className="p-4">Data/Hora</th>
                <th className="p-4">Valor</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              <tr>
                <td className="p-4 font-medium text-gray-900">João Silva</td>
                <td className="p-4">Fisioterapia</td>
                <td className="p-4">Hoje, 14:00</td>
                <td className="p-4">R$ 150,00</td>
                <td className="p-4"><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Pago</span></td>
              </tr>
              <tr>
                <td className="p-4 font-medium text-gray-900">Maria Souza</td>
                <td className="p-4">Massagem</td>
                <td className="p-4">Amanhã, 09:00</td>
                <td className="p-4">R$ 200,00</td>
                <td className="p-4"><span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">Agendado</span></td>
              </tr>
              <tr>
                <td className="p-4 font-medium text-gray-900">Carlos Pereira</td>
                <td className="p-4">Consulta</td>
                <td className="p-4">19/12, 10:00</td>
                <td className="p-4">R$ 150,00</td>
                <td className="p-4"><span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">Agendado</span></td>
              </tr>
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
}