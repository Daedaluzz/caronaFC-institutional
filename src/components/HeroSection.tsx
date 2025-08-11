import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-4 py-16 bg-gradient-to-br from-robin-egg-blue/10 via-emerald/5 to-lime/10"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Logo */}
        <div className="mb-8">
          <Image
            src="/logo.svg"
            alt="Carona FC Logo"
            width={200}
            height={200}
            priority
            className="mx-auto mb-6"
          />
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-robin-egg-blue via-emerald to-lime bg-clip-text text-transparent">
          Carona FC
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-foreground/80 mb-8 max-w-3xl mx-auto leading-relaxed">
          A comunidade de carona que conecta pessoas,
          <span className="text-emerald font-semibold">
            {" "}
            melhora a mobilidade urbana{" "}
          </span>
          e cria novas amizades compartilhando a mesma rota
        </p>

        {/* Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto">
          <div className="bg-white/50 dark:bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-emerald/20">
            <div className="text-3xl mb-3">🚗</div>
            <h3 className="font-semibold text-emerald mb-2">Conecte-se</h3>
            <p className="text-sm text-foreground/70">
              Encontre pessoas na sua rota
            </p>
          </div>
          <div className="bg-white/50 dark:bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-lime/20">
            <div className="text-3xl mb-3">🤝</div>
            <h3 className="font-semibold text-lime mb-2">Faça Amigos</h3>
            <p className="text-sm text-foreground/70">Crie novas conexões</p>
          </div>
          <div className="bg-white/50 dark:bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-robin-egg-blue/20">
            <div className="text-3xl mb-3">🌱</div>
            <h3 className="font-semibold text-robin-egg-blue mb-2">
              Sustentável
            </h3>
            <p className="text-sm text-foreground/70">
              Melhore a mobilidade urbana
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-gradient-to-r from-robin-egg-blue to-emerald text-white font-semibold px-8 py-4 rounded-full hover:scale-105 transition-transform duration-200 shadow-lg">
            Saiba Como Participar
          </button>
          <button className="border-2 border-emerald text-emerald font-semibold px-8 py-4 rounded-full hover:bg-emerald hover:text-white transition-colors duration-200">
            Conheça a Comunidade
          </button>
        </div>
      </div>
    </section>
  );
}
