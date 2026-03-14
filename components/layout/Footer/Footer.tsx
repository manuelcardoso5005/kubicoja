export default function Footer() {
  return (
    <footer className="w-full border-t bg-gray-100 text-gray-700 mt-12">
      <div className="max-w-6xl mx-auto py-6 px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} Kubicoja. Todos os direitos reservados.</p>

        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-black transition">Sobre nós</a>
          <a href="#" className="hover:text-black transition">Contato</a>
          <a href="#" className="hover:text-black transition">Política de privacidade</a>
        </div>
      </div>
    </footer>
  );
}