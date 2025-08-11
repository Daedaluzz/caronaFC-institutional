export default function CommunityStats() {
  return (
    <section
      id="community"
      className="py-20 px-4 bg-gradient-to-r from-robin-egg-blue/5 via-emerald/5 to-lime/5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Uma Comunidade
            <span className="bg-gradient-to-r from-emerald to-lime bg-clip-text text-transparent">
              {" "}
              Exclusiva
            </span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
            Fazemos parte de uma comunidade crescente e seleta, onde qualidade e
            segurança são prioridades absolutas.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/70 dark:bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center border border-robin-egg-blue/20 hover:border-robin-egg-blue/40 transition-colors">
            <div className="text-5xl md:text-6xl font-bold text-robin-egg-blue mb-4">
              300+
            </div>
            <h3 className="text-xl font-semibold mb-2 text-foreground">
              Membros Ativos
            </h3>
            <p className="text-foreground/60">
              Pessoas confiáveis que fazem parte da nossa comunidade
            </p>
          </div>

          <div className="bg-white/70 dark:bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center border border-emerald/20 hover:border-emerald/40 transition-colors">
            <div className="text-5xl md:text-6xl font-bold text-emerald mb-4">
              100%
            </div>
            <h3 className="text-xl font-semibold mb-2 text-foreground">
              Por Indicação
            </h3>
            <p className="text-foreground/60">
              Entrada apenas por recomendação de membros existentes
            </p>
          </div>

          <div className="bg-white/70 dark:bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center border border-lime/20 hover:border-lime/40 transition-colors">
            <div className="text-5xl md:text-6xl font-bold text-lime mb-4">
              ∞
            </div>
            <h3 className="text-xl font-semibold mb-2 text-foreground">
              Lista de Espera
            </h3>
            <p className="text-foreground/60">
              Muitas pessoas aguardam uma oportunidade de participar
            </p>
          </div>
        </div>

        {/* Exclusivity Banner */}
        <div className="bg-gradient-to-r from-emerald via-malachite to-lime rounded-3xl p-8 md:p-12 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-4xl font-bold mb-6">
              🎯 Acesso Exclusivo por Indicação
            </h3>
            <p className="text-lg md:text-xl mb-8 opacity-90 leading-relaxed">
              Para manter a qualidade, segurança e confiabilidade da nossa
              comunidade, novos membros só entram através de indicação de
              membros existentes. Isso garante que todos compartilhem dos mesmos
              valores de respeito, pontualidade e responsabilidade.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl mb-3">🔒</div>
                <h4 className="font-semibold mb-2">Segurança</h4>
                <p className="text-sm opacity-80">Membros verificados</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl mb-3">🤝</div>
                <h4 className="font-semibold mb-2">Confiabilidade</h4>
                <p className="text-sm opacity-80">Comunidade responsável</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl mb-3">⭐</div>
                <h4 className="font-semibold mb-2">Qualidade</h4>
                <p className="text-sm opacity-80">Experiência premium</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
