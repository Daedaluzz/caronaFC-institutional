import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-foreground/5 to-foreground/10 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.svg"
                alt="Carona FC Logo"
                width={40}
                height={40}
              />
              <h3 className="text-xl font-bold text-emerald">Carona FC</h3>
            </div>
            <p className="text-foreground/70 text-sm leading-relaxed">
              A comunidade de carona que conecta pessoas, melhora a mobilidade
              urbana e cria novas amizades compartilhando a mesma rota.
            </p>
          </div>

          {/* Community Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">
              Nossa Comunidade
            </h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li className="flex items-center gap-2">
                <span className="text-emerald">✓</span>
                Mais de 300 membros ativos
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald">✓</span>
                Acesso exclusivo por indicação
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald">✓</span>
                Comunidade segura e confiável
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald">✓</span>
                Mobilidade urbana sustentável
              </li>
            </ul>
          </div>

          {/* Values */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">
              Nossos Valores
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-robin-egg-blue text-lg">🛡️</span>
                <span className="text-sm text-foreground/70">
                  Segurança em primeiro lugar
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-emerald text-lg">🤝</span>
                <span className="text-sm text-foreground/70">
                  Confiabilidade e respeito
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lime text-lg">🌱</span>
                <span className="text-sm text-foreground/70">
                  Sustentabilidade ambiental
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-malachite text-lg">💚</span>
                <span className="text-sm text-foreground/70">
                  Conexões humanas genuínas
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-foreground/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-sm text-foreground/60">
                © 2025 Carona FC - Criada por{" "}
                <span className="text-emerald font-semibold">
                  Monick Pimenta
                </span>
              </p>
              <p className="text-xs text-foreground/50 mt-1">
                Uma comunidade para fãs de carona
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-foreground/50">
              <span>Feito com</span>
              <span className="text-red-500">❤️</span>
              <span>para uma mobilidade mais sustentável</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
