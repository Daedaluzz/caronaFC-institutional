export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 px-4 bg-gradient-to-b from-transparent to-emerald/5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
            O que é o
            <span className="bg-gradient-to-r from-robin-egg-blue to-emerald bg-clip-text text-transparent">
              {" "}
              Carona FC
            </span>
            ?
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            Uma comunidade exclusiva onde passageiros e motoristas que
            compartilham da mesma rota se conectam para criar caronas seguras,
            econômicas e sustentáveis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="bg-white/50 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-emerald/10">
              <h3 className="text-2xl font-semibold mb-4 text-emerald">
                🎯 Nossa Missão
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Transformar a mobilidade urbana através de uma comunidade
                confiável e organizada, onde cada carona é uma oportunidade de
                fazer novas conexões e contribuir para um trânsito mais
                sustentável.
              </p>
            </div>

            <div className="bg-white/50 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-lime/10">
              <h3 className="text-2xl font-semibold mb-4 text-lime">
                🛡️ Segurança em Primeiro Lugar
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Todos os membros entram apenas por indicação, garantindo uma
                comunidade segura, confiável e bem organizada. Conhecemos cada
                pessoa que faz parte da nossa família Carona FC.
              </p>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-8">
            <div className="bg-white/50 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-robin-egg-blue/10">
              <h3 className="text-2xl font-semibold mb-4 text-robin-egg-blue">
                🌟 Como Funciona
              </h3>
              <ul className="space-y-3 text-foreground/80">
                <li className="flex items-start gap-3">
                  <span className="text-robin-egg-blue font-semibold">1.</span>
                  <span>Compartilhe sua rota e horários</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-robin-egg-blue font-semibold">2.</span>
                  <span>Conecte-se com pessoas da mesma região</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-robin-egg-blue font-semibold">3.</span>
                  <span>Combine caronas e faça novas amizades</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-robin-egg-blue font-semibold">4.</span>
                  <span>Aproveite uma mobilidade mais sustentável</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-emerald/10 to-lime/10 rounded-2xl p-8 border border-malachite/20">
              <h3 className="text-2xl font-semibold mb-4 text-malachite">
                💚 Impacto Positivo
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Cada carona compartilhada reduz o número de veículos nas ruas,
                diminui a poluição e contribui para um futuro mais sustentável.
                Juntos, estamos transformando o jeito de se locomover na cidade.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
