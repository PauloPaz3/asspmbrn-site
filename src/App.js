import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button"; // OU sua versão inline se estiver usando a Opção A
import { Mail, Phone, MapPin } from "lucide-react"; // pode remover se não usar

// depois disso, defina seus componentes normalmente



function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-800 to-blue-600 text-white py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold">ASSPMBMRN</h1>
        <p className="mt-4 text-lg md:text-xl">
          Associação de Subtenentes e Sargentos da Polícia Militar e Bombeiros Militares do RN
        </p>
        <Button className="mt-6 text-lg px-6 py-3">Seja um Associado</Button>
      </section>

      {/* Destaque com Foto e Texto (como o site de exemplo) */}
      <section className="bg-white py-16 px-4 md:px-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">
              PRESIDENTE MILTON VIEIRA RECEBE COMENDA DA ONU EM HOMENAGEM NO 10º BPM/M
            </h2>
            <p className="text-lg">
              O Presidente da ACS, Milton Vieira, após deliberação de competente comissão,
              foi agraciado com a Medalha do Mérito Policial "Lei e Ordem", outorgada pelo
              10º Batalhão de Polícia Militar Metropolitano "Coronel PM Bertholazzi",
              que fica em Santo André, região do ABC paulista.
            </p>
            <Button className="mt-6">Ver mais novidades</Button>
          </div>
          <div>
            <img
              src="https://user-images.githubusercontent.com/86113683/266601650-8b3b6217-03f9-4bd6-8d03-070c9e037295.png"
              alt="Homenagem ao presidente Milton Vieira"
              className="rounded shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Sobre a Associação */}
      <section className="py-16 px-4 md:px-20 bg-gray-50">
        <h2 className="text-3xl font-semibold mb-6 text-center">Quem Somos</h2>
        <p className="max-w-3xl mx-auto text-center text-lg">
          Fundada em 1991, a ASSPMBMRN é uma entidade representativa que luta pelos direitos dos
          Subtenentes e Sargentos da Polícia Militar e Bombeiros Militares do Rio Grande do Norte.
        </p>
      </section>
    </>
  );
}

function AssociarPage() {
  return (
    <section className="py-16 px-4 md:px-20 bg-blue-50 min-h-screen">
      <h2 className="text-3xl font-semibold mb-6 text-center">Formulário de Associação</h2>
      <form className="max-w-2xl mx-auto grid gap-4">
        <input type="text" placeholder="Nome completo" className="p-3 border border-gray-300 rounded" required />
        <input type="email" placeholder="Email" className="p-3 border border-gray-300 rounded" required />
        <input type="text" placeholder="Telefone" className="p-3 border border-gray-300 rounded" required />
        <input type="text" placeholder="CPF" className="p-3 border border-gray-300 rounded" required />
        <input type="text" placeholder="Endereço" className="p-3 border border-gray-300 rounded" required />
        <textarea placeholder="Mensagem adicional" rows={4} className="p-3 border border-gray-300 rounded" />
        <Button type="submit" className="w-full text-lg">
          Enviar
        </Button>
      </form>
    </section>
  );
}

function ServicosPage() {
  return (
    <section className="py-16 px-4 md:px-20 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-semibold mb-10 text-center">Serviços da Associação</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-bold mb-2">Atendimento Jurídico</h3>
            <p>Assistência jurídica para associados nas áreas cível, criminal e administrativa.</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-bold mb-2">Apoio Social</h3>
            <p>Serviço social e psicológico gratuito para os membros da associação e familiares.</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-bold mb-2">Convênios</h3>
            <p>Benefícios em educação, saúde, comércio e lazer por meio de parcerias.</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <Router>
      <header className="bg-blue-900 text-white py-4 px-6 flex justify-between items-center">
        <h1 className="text-xl font-bold">ASSPMBMRN</h1>
        <nav className="flex gap-4 text-sm md:text-base">
          <Link to="/" className="hover:underline">
            Início
          </Link>
          <Link to="/servicos" className="hover:underline">
            Serviços
          </Link>
          <Link to="/associar" className="hover:underline">
            Seja um Associado
          </Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/servicos" element={<ServicosPage />} />
        <Route path="/associar" element={<AssociarPage />} />
      </Routes>
      <footer className="bg-blue-900 text-white py-6 text-center text-sm">
        &copy; {new Date().getFullYear()} ASSPMBMRN - Todos os direitos reservados.
      </footer>
    </Router>
  );
}