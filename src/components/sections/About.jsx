import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import retrato from '../../assets/eliseu-germano.webp';

const About = () => {
  // Variantes de animação para elementos
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        duration: 0.8,
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="about" className="py-20 bg-dark">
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
            Sobre <span className="text-primary">Mim</span>
          </motion.h2>
          <motion.div 
            className="w-20 h-1 mx-auto bg-primary"
            variants={itemVariants}
          ></motion.div>
        </motion.div>

        <motion.div 
          className="flex flex-col items-center gap-10 md:flex-row"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {/* Coluna da imagem */}
          <motion.div 
            className="w-full md:w-1/2"
            variants={itemVariants}
          >
            <div className="relative mx-auto overflow-hidden rounded-lg max-w-md">
              <div className="relative z-10 aspect-[4/5] bg-dark-light rounded-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
                <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                  <img src={retrato} alt="Retrato de Eliseu Germano de Oliveira Martins" className="h-full w-full object-cover" />
                </div>
              </div>
              
              {/* Elementos decorativos */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/30 rounded-full blur-xl"></div>
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-xl"></div>
            </div>
          </motion.div>

          {/* Coluna do texto */}
          <motion.div 
            className="w-full md:w-1/2"
            variants={itemVariants}
          >
            <h3 className="mb-4 text-2xl font-bold">Desenvolvedor front-end</h3>
            <p className="mb-6 text-gray-300">
              Na Caval™ ITxp, desenvolvo interfaces web, integro APIs e escrevo testes unitários.
              Também trabalho com React Native em aplicações móveis.
            </p>
            <p className="mb-6 text-gray-300">
              Na FiveM Mods, desenvolvo soluções para mods em colaboração remota com uma equipe internacional.
            </p>
            <p className="mb-6 text-gray-300">
              Curso o bacharelado em Sistemas de Informação na Faculdade Uniessa.
              Nos meus projetos pessoais, uso React para organizar as finanças no Bioo Finanças
              e acompanhar os gastos do meu carro no Golf Manager.
            </p>
            <Link to="/projects" className="mb-6 inline-block text-primary underline">
              Conheça meus projetos
            </Link>

            {/* Informações pessoais */}
            <div className="grid grid-cols-1 gap-4 mb-8 sm:grid-cols-2">
              <div>
                <span className="font-semibold text-primary">Nome:</span> Eliseu Germano de Oliveira Martins
              </div>
              <div>
                <span className="font-semibold text-primary">Email:</span> eliseugermano@hotmail.com
              </div>
              <div>
                <span className="font-semibold text-primary">Localização:</span> Uberlândia, MG
              </div>
              <div>
                <span className="font-semibold text-primary">Disponível:</span> Para trabalho
              </div>
            </div>
            
            {/* Botão de download do CV */}
            <a 
              href="/cv.pdf" 
              download="Curriculo-Eliseu-Germano.pdf" 
              className="btn btn-primary inline-flex items-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Baixar currículo (PDF)
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
