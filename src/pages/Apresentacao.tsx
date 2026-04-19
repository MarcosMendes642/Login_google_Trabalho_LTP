import { Link } from "react-router-dom";
export function Apresentacao() {
  return (
    <div className="page-wrapper">
      <header className="navbar">
        <nav>
          <Link to="/">Home</Link>
          <Link to="/apresentacao">Apresentação</Link>
          <Link to="/cadastro">Cadastro</Link>
        </nav>
      </header>

      <main className="main-content">
        <section className="card apresentacao-card">
          <h1>Quem sou eu?</h1>

          <p className="intro-text">
            Olá! Me chamo <strong>Marcos Mendes</strong>, sou aspirante a
            Desenvolvedor Full Stack e aluno formando do curso técnico em
            Informática na <strong>ETEAC - FAETEC</strong>. Atualmente, estou no
            3º ano, dedicando-me ao aperfeiçoamento de lógica e linguagens
            modernas, <strong>Futuro dev👨‍💻</strong>.
          </p>

          <div className="details-container">
            <details>
              <summary>🚀 Minhas Habilidades Técnicas</summary>
              <ul>
                <li>
                  <strong>Frontend:</strong> HTML5, CSS3, React.js e Vite
                </li>
                <li>
                  <strong>Linguagens:</strong> JavaScript e TypeScript
                </li>
                <li>
                  <strong>Especialidades:</strong> Desenvolvimento de projetos e
                  Integração de APIs
                </li>
              </ul>
            </details>

            <details>
              <summary>📂 Projetos em Desenvolvimento</summary>
              <p>Minha jornada prática envolve aplicações funcionais:</p>
              <ul>
                <li>
                  <strong>TCC & SNCT:</strong> Projetos focados em soluções
                  técnicas para a comunidade acadêmica.
                </li>
                <li>
                  <strong>Finanças Inteligentes:</strong> Dashboard completo
                  para controle de gastos e balanço financeiro.
                </li>
                <li>
                  <strong>To-Do List:</strong> Gestão de produtividade com
                  persistência de dados.
                </li>
                <li>
                  <strong>Currency Converter:</strong> Conversor de moedas em
                  tempo real utilizando integração com APIs.
                </li>
                <li>
                  {" "}
                  <p>
                    Acesse meu{" "}
                    <a
                      href="https://github.com/MarcosMendes642"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </p>
                </li>
              </ul>
            </details>

            <details>
              <summary>🎮 Hobbies & Estilo de Vida</summary>
              <ul>
                <li>Jogar videogames;</li>
                <li>Sair com meus amigos;</li>
                <li>Praticar musculação;</li>
                <li>
                  Estudar novas bibliotecas de programação e tendências de
                  UI/UX.
                </li>
              </ul>
            </details>
          </div>

          <p className="orientacao-text">
            *Este projeto é parte integrante do trabalho de Linguagem Técnica de
            Programação, sob orientação do Professor Henrique.
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>
          Desenvolvido por{" "}
          <a
            href="https://github.com/MarcosMendes642"
            target="_blank"
            rel="noopener noreferrer"
          >
            Marcos Mendes
          </a>
        </p>
      </footer>
    </div>
  );
}
