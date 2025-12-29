"use client";

import { useState } from "react";
import { format, addDays, isSameDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Loader2, CheckCircle, Calendar, User, Phone, ChevronLeft } from "lucide-react";

const HOURS = ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"];

export default function BookingCalendar() {
  const [step, setStep] = useState<'time' | 'form' | 'success'>('time');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', phone: '' });

  const days = Array.from({ length: 5 }).map((_, i) => addDays(new Date(), i));

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: format(selectedDate, 'yyyy-MM-dd'),
          time: selectedTime,
          name: formData.name,
          phone: formData.phone,
          serviceName: "Consulta Fisioterapia"
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro ao agendar');
      
      setStep('success');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (step === 'success') {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-green-100 max-w-md w-full mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 p-4 rounded-full">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Agendado com Sucesso!</h2>
        <p className="text-gray-600 mb-8">
          Te aguardamos no dia <br/>
          <strong className="text-gray-900 text-lg">{format(selectedDate, "dd/MM")} às {selectedTime}</strong>
        </p>
        <button 
          onClick={() => { setStep('time'); setSelectedTime(null); setFormData({name:'', phone:''}); }}
          className="text-blue-600 font-semibold hover:bg-blue-50 px-4 py-2 rounded-lg transition"
        >
          Fazer novo agendamento
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 max-w-md w-full mx-auto overflow-hidden">
      <div className="bg-gray-50 p-4 border-b border-gray-100 flex items-center justify-between">
        {step === 'form' ? (
          <button onClick={() => setStep('time')} className="flex items-center text-sm text-gray-500 hover:text-gray-900">
            <ChevronLeft className="w-4 h-4 mr-1" /> Voltar
          </button>
        ) : (
          <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Passo 1 de 2</span>
        )}
        <h2 className="text-sm font-bold text-gray-800">
          {step === 'time' ? 'Escolha o Horário' : 'Seus Dados'}
        </h2>
      </div>

      <div className="p-6">
        {step === 'time' && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <label className="block text-xs font-bold text-gray-400 uppercase mb-3">Selecione o dia</label>
            <div className="flex gap-3 overflow-x-auto pb-4 mb-6 scrollbar-thin scrollbar-thumb-gray-200">
              {days.map((date) => {
                const isSelected = isSameDay(date, selectedDate);
                return (
                  <button
                    key={date.toString()}
                    onClick={() => { setSelectedDate(date); setSelectedTime(null); }}
                    className={`flex flex-col items-center min-w-[4.5rem] p-3 rounded-xl border transition-all duration-200 ${
                      isSelected
                        ? "bg-blue-600 text-white border-blue-600 shadow-lg scale-105"
                        : "bg-white text-gray-600 border-gray-200 hover:border-blue-400 hover:bg-gray-50"
                    }`}
                  >
                    <span className="text-xs font-medium uppercase opacity-90">{format(date, "EEE", { locale: ptBR })}</span>
                    <span className="text-xl font-bold">{format(date, "dd")}</span>
                  </button>
                );
              })}
            </div>

            <label className="block text-xs font-bold text-gray-400 uppercase mb-3">Horários livres</label>
            <div className="grid grid-cols-3 gap-3 mb-8">
              {HOURS.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-2.5 rounded-lg text-sm font-semibold border transition-all ${
                    selectedTime === time
                      ? "bg-blue-600 text-white border-blue-600 ring-4 ring-blue-100"
                      : "bg-white text-gray-700 border-gray-200 hover:border-blue-500 hover:text-blue-600"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep('form')}
              disabled={!selectedTime}
              className="w-full bg-gray-900 hover:bg-black disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              Continuar
            </button>
          </div>
        )}

        {step === 'form' && (
          <form onSubmit={handleConfirm} className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="bg-blue-50 p-4 rounded-xl flex items-center gap-4 border border-blue-100">
              <div className="bg-white p-2 rounded-lg shadow-sm">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-blue-600 uppercase font-bold tracking-wide">Agendando para</p>
                <p className="text-gray-900 font-semibold">
                  {format(selectedDate, "dd 'de' MMMM", { locale: ptBR })} às {selectedTime}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Seu Nome Completo</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-400" />
                <input 
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  placeholder="Ex: João Silva"
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-gray-50 focus:bg-white text-gray-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">WhatsApp / Celular</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-400" />
                <input 
                  required
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  placeholder="(11) 99999-9999"
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-gray-50 focus:bg-white text-gray-900"
                />
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100 flex items-center gap-2">
                <span className="font-bold">Erro:</span> {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-200 transition-all flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5" /> : 'Confirmar Agendamento'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}