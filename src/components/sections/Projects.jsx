import { motion } from 'framer-motion';

import golfPreview from '../../../docs/projetos/golf-manager-relatorio.webp';
import biooPreview from '../../../docs/projetos/bioo-financas-visao-geral.webp';
import isabellaPreview from '../../../docs/projetos/isabella-sales-inicio.webp';

const catalogUrl =
  'https://github.com/Eliseu-Oliveira/Portfolio-React/blob/main/docs/projetos';

const projects = [
  {
    id: 1,
    title: 'Bioo Finanças',
    image: biooPreview,
    imageAlt: 'Visão geral do Bioo Finanças v2.3 com resumo mensal, evolução financeira e gastos por categoria',
    description: 'Aplicativo para organizar receitas, despesas e compras parceladas em reais.',
    technologies: ['React', 'JavaScript', 'Vite'],
    repoUrl: 'https://github.com/Eliseu-Oliveira/bioohubs',
    docsUrl: `${catalogUrl}/bioo-financas.md`,
  },
  {
    id: 2,
    title: 'Nutricionista Isabella Sales',
    image: isabellaPreview,
    imageAlt: 'Página inicial da Bella Sales com a chamada sobre alimentação e o botão Agendar consulta',
    description: 'Site que apresenta a abordagem da nutricionista, seus serviços e os canais de contato.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Eliseu-Oliveira/Nutricionista-Isabela',
    docsUrl: `${catalogUrl}/nutricionista-isabella-sales.md`,
  },
  {
    id: 3,
    title: 'Golf Manager',
    image: golfPreview,
    imageAlt: 'Relatório do Golf Manager com gráfico de gastos de 2027 e despesas de janeiro divididas entre combustível e óleo',
    description: 'Garagem digital do Golf Generation 2004. Explore gastos por mês e por ano na demonstração de 2027.',
    technologies: ['React', 'Firebase', 'Vite'],
    repoUrl: 'https://github.com/Eliseu-Oliveira/golf-manager',
    docsUrl: `${catalogUrl}/golf-manager.md`,
    demoUrl: 'https://golf-generation.netlify.app/?demo=1',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-dark">
      <div className="container px-4 mx-auto">
        <motion.div
          className="mb-12 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.h2
            className="section-title"
            variants={itemVariants}
          >
            Meus <span className="text-primary">Projetos</span>
          </motion.h2>
          <motion.div
            className="w-20 h-1 mx-auto bg-primary"
            variants={itemVariants}
          ></motion.div>
          <motion.p
            className="max-w-2xl mx-auto mt-4 text-gray-300"
            variants={itemVariants}
          >
            Confira alguns dos meus trabalhos mais recentes e relevantes.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              {/* Conteúdo do card */}
              <div className="p-6">
                <h3 className="mb-2 text-xl font-bold">{project.title}</h3>
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="mb-4 h-auto w-full rounded-lg"
                    loading="lazy"
                  />
                )}
                <p className="mb-4 text-gray-300">{project.description}</p>
                <div className="mb-4 flex flex-wrap gap-4">
                  <a className="text-white underline" href={project.repoUrl}>
                    Ver código<span className="sr-only"> — {project.title}</span>
                  </a>

                  {project.docsUrl && (
                    <a className="text-white underline" href={project.docsUrl}>
                      Ver documentação<span className="sr-only"> — {project.title}</span>
                    </a>
                  )}

                  {project.demoUrl && (
                    <a className="text-white underline" href={project.demoUrl}>
                      Abrir site<span className="sr-only"> — {project.title}</span>
                    </a>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

