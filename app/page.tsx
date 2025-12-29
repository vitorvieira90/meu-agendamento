import BookingCalendar from "@/components/BookingCalendar";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto text-center mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
          Dr. Fisioterapeuta
        </h1>
        <p className="text-gray-500">
          Agende sua sessão de recuperação em menos de 1 minuto.
        </p>
      </div>
      
      <BookingCalendar />
      
      <div className="mt-8 text-center text-sm text-gray-400">
        <p>© 2024 Clínica Exemplo. Todos os direitos reservados.</p>
      </div>
    </main>
  );
}