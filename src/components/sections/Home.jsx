import { Link } from 'react-router-dom';

const Home = () => (
  <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-dark to-dark-light">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute left-10 top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-20 right-10 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
    </div>

    <div className="container relative mx-auto px-4 py-20 text-center">
      <h1 className="mx-auto mb-6 max-w-4xl text-balance text-4xl font-bold text-white md:text-6xl">
        Eliseu Germano de Oliveira Martins
      </h1>
      <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-300">
        Estudo Sistemas de Informação e desenvolvo aplicações web com React. No Bioo Finanças, organizo receitas e despesas. No Golf Manager, acompanho os gastos do meu carro.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/projects" className="btn btn-primary">Explorar projetos</Link>
        <Link to="/contact" className="btn border border-gray-600 hover:border-primary hover:text-primary">Contato</Link>
      </div>
    </div>
  </section>
);

export default Home;
