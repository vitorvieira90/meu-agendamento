import { supabaseAdmin } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { name, phone, date, time, serviceName } = await req.json();

    if (!name || !phone || !date || !time) {
      return NextResponse.json({ error: 'Dados incompletos' }, { status: 400 });
    }

    const startTimeISO = `${date}T${time}:00-03:00`; 
    const [hour] = time.split(':');
    const endHour = parseInt(hour) + 1;
    const endTimeISO = `${date}T${endHour.toString().padStart(2, '0')}:00:00-03:00`;

    const { data: isAvailable, error: rpcError } = await supabaseAdmin
      .rpc('is_slot_available', {
        desired_start_time: startTimeISO,
        desired_end_time: endTimeISO
      });

    if (rpcError) throw new Error(rpcError.message);

    if (isAvailable === false) {
      return NextResponse.json(
        { error: 'Desculpe, este horário acabou de ser reservado.' },
        { status: 409 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from('appointments')
      .insert({
        customer_name: name,
        customer_phone: phone,
        service_name: serviceName,
        start_time: startTimeISO,
        end_time: endTimeISO,
        status: 'confirmed'
      })
      .select()
      .single();

    if (error) throw new Error(error.message);

    return NextResponse.json({ success: true, appointment: data });

  } catch (error: any) {
    console.error('Erro no agendamento:', error);
    return NextResponse.json({ error: 'Erro interno ao agendar.' }, { status: 500 });
  }
}