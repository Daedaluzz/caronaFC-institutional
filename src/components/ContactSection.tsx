export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 px-4 bg-gradient-to-b from-emerald/5 to-transparent"
    >
      <div className="max-w-6xl mx-auto">
        {/* Leadership Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            Conheça Nossa
            <span className="bg-gradient-to-r from-robin-egg-blue to-emerald bg-clip-text text-transparent">
              {" "}
              Fundadora
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Founder Info */}
          <div className="bg-white/50 dark:bg-white/5 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-emerald/20">
            <div className="text-center mb-8">
              <div className="w-32 h-32 bg-gradient-to-br from-robin-egg-blue to-emerald rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
                MP
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-emerald mb-2">
                Monick Pimenta
              </h3>
              <p className="text-lg text-foreground/70 mb-6">
                Criadora e Responsável pela Carona FC
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-foreground/80 leading-relaxed">
                <span className="text-emerald font-semibold">
                  Monick Pimenta
                </span>{" "}
                é a visionária por trás da Carona FC, uma comunidade que nasceu
                da necessidade de conectar pessoas de forma segura e sustentável
                na mobilidade urbana.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Através de sua liderança dedicada, a Carona FC cresceu
                organicamente para mais de 300 membros ativos, mantendo sempre
                os valores de segurança, confiabilidade e responsabilidade
                social.
              </p>
            </div>
          </div>

          {/* Right - Community Values */}
          <div className="space-y-6">
            <div className="bg-white/50 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-robin-egg-blue/10">
              <h4 className="text-xl font-semibold text-robin-egg-blue mb-3 flex items-center gap-3">
                <span className="text-2xl">🎯</span>
                Visão
              </h4>
              <p className="text-foreground/80">
                Criar uma rede de mobilidade urbana sustentável e segura, onde
                cada viagem é uma oportunidade de conexão humana.
              </p>
            </div>

            <div className="bg-white/50 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-emerald/10">
              <h4 className="text-xl font-semibold text-emerald mb-3 flex items-center gap-3">
                <span className="text-2xl">💚</span>
                Valores
              </h4>
              <p className="text-foreground/80">
                Segurança, confiabilidade, sustentabilidade e o poder das
                conexões humanas autênticas.
              </p>
            </div>

            <div className="bg-white/50 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-lime/10">
              <h4 className="text-xl font-semibold text-lime mb-3 flex items-center gap-3">
                <span className="text-2xl">🚀</span>
                Missão
              </h4>
              <p className="text-foreground/80">
                Facilitar conexões seguras entre pessoas que compartilham rotas,
                promovendo mobilidade sustentável e novas amizades.
              </p>
            </div>
          </div>
        </div>

        {/* How to Join Section */}
        <div className="bg-gradient-to-r from-robin-egg-blue via-emerald to-lime rounded-3xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Como Fazer Parte da Carona FC?
          </h3>
          <p className="text-lg md:text-xl mb-8 opacity-90 max-w-4xl mx-auto leading-relaxed">
            Por ser uma comunidade exclusiva e focada na segurança, o acesso é
            restrito a indicações de membros existentes. Se você conhece alguém
            da Carona FC, peça uma indicação!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-4xl mb-4">👥</div>
              <h4 className="text-xl font-semibold mb-3">Conheça um Membro</h4>
              <p className="opacity-90">
                Conecte-se com alguém que já faz parte da nossa comunidade e
                demonstre que compartilha dos nossos valores.
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-4xl mb-4">✅</div>
              <h4 className="text-xl font-semibold mb-3">
                Receba uma Indicação
              </h4>
              <p className="opacity-90">
                Um membro atual pode indicá-lo, garantindo que você se encaixe
                no perfil da nossa comunidade.
              </p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
            <p className="text-lg opacity-90">
              <span className="font-semibold">💡 Dica:</span> Mostre que você
              valoriza segurança, pontualidade e respeito - esses são os pilares
              da nossa comunidade!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
