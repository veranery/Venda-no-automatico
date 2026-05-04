export default function App() {
  return (
    <div className="size-full overflow-y-auto">
      <section className="min-h-screen bg-[#F4C430] px-6 py-16 md:px-12 lg:px-20 flex items-center">
        <div className="max-w-5xl mx-auto w-full">
          <div className="space-y-6 text-center">
            <div className="flex gap-2 items-center justify-center">
              <span className="text-[#0B0B0B] tracking-widest uppercase text-xs md:text-sm">ESTRATÉGIA</span>
              <span className="text-[#0B0B0B]">•</span>
              <span className="text-[#0B0B0B] tracking-widest uppercase text-xs md:text-sm">AUTOMAÇÃO</span>
              <span className="text-[#0B0B0B]">•</span>
              <span className="text-[#0B0B0B] tracking-widest uppercase text-xs md:text-sm">VENDAS</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl text-[#0B0B0B] !leading-tight !font-bold">
                Transforme seu negócio em uma
              </h1>

              <div className="inline-block bg-[#0B0B0B] px-6 py-3 rounded-3xl">
                <h1 className="text-4xl md:text-5xl lg:text-6xl text-white !leading-tight !font-bold">
                  máquina de vendas
                </h1>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl text-[#0B0B0B] !leading-tight !font-bold">
                no automático
              </h1>
            </div>

            <p className="text-lg md:text-xl text-[#0B0B0B]/80 max-w-2xl mx-auto">
              Venda todos os dias com estratégia, conteúdo e tecnologia
            </p>

            <div className="flex items-center gap-3 text-[#0B0B0B] justify-center">
              <div className="w-12 h-1 bg-[#0B0B0B] rounded-full"></div>
              <p className="text-sm md:text-base">Crescimento comprovado em casos reais</p>
            </div>

            <button onClick={() => window.open('https://wa.link/l0xdxf', '_blank')}
            className="bg-[#0B0B0B] text-white px-8 py-4 rounded-full hover:scale-105 transition-transform shadow-lg mt-8">
              👉 QUERO VENDER TODOS OS DIAS
            </button>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-white px-6 py-20 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#0B0B0B] text-center mb-12 !font-bold">
            Você está fazendo tudo… mas não vende?
          </h2>

          <div className="space-y-6 mb-12">
            <div className="flex items-start gap-4">
              <span className="text-2xl">❌</span>
              <p className="text-lg text-[#0B0B0B]/80">Posta todos os dias e não vê resultado</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-2xl">❌</span>
              <p className="text-lg text-[#0B0B0B]/80">Não tem processo de vendas</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-2xl">❌</span>
              <p className="text-lg text-[#0B0B0B]/80">Depende de responder cliente</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-2xl">❌</span>
              <p className="text-lg text-[#0B0B0B]/80">Instagram não gera dinheiro</p>
            </div>
          </div>

          <div className="bg-[#FDF5E6] border-2 border-[#F4C430] rounded-3xl p-8 shadow-lg">
            <p className="text-xl md:text-2xl text-[#0B0B0B] text-center !font-semibold">
              O problema não é o seu produto.<br />É a falta de estratégia.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="bg-[#FDF5E6] px-6 py-20 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-2xl md:text-3xl lg:text-4xl text-[#0B0B0B] mb-4 !font-semibold">
            Eu crio um sistema completo para você vender todos os dias
          </p>
          <div className="inline-block bg-[#F4C430] px-6 py-3 rounded-3xl shadow-lg">
            <p className="text-xl md:text-2xl text-[#0B0B0B] !font-bold">
              sem depender de sorte ou tempo
            </p>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="bg-white px-6 py-20 md:px-12 lg:px-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#0B0B0B] text-center mb-16 !font-bold">
            Resultados reais, não promessa
          </h2>

          <div className="space-y-8">
            {/* Bloco 1 - Magia Kids */}
            <div className="bg-white border-2 border-[#0B0B0B] rounded-3xl p-8 md:p-12 shadow-xl">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <h3 className="text-2xl md:text-3xl text-[#0B0B0B] !font-bold">
                    Magia Kids (loja infantil)
                  </h3>
                  <p className="text-xl md:text-2xl text-[#0B0B0B] !font-semibold">
                    👉 De 0 a +20 mil seguidores
                  </p>
                  <p className="text-base text-[#0B0B0B]/70">
                    Crescimento construído com estratégia, conteúdo e consistência
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#F4F4F4] rounded-2xl p-4 shadow-lg">
                    <img
                      src="/images/inicio.jpeg"
                      alt="Início do perfil"
                      className="w-full h-auto rounded-lg"
                    />
                    <p className="text-center text-sm text-[#0B0B0B]/70 mt-2">Início</p>
                  </div>
                  <div className="bg-[#F4F4F4] rounded-2xl p-4 shadow-lg">
                    <img
                      src="/images/20k.jpeg"
                      alt="20k seguidores"
                      className="w-full h-auto rounded-lg"
                    />
                    <p className="text-center text-sm text-[#0B0B0B]/70 mt-2">20k seguidores</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bloco 2 - Mormaii */}
            <div className="bg-white border-2 border-[#0B0B0B] rounded-3xl p-8 md:p-12 shadow-xl">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <h3 className="text-2xl md:text-3xl text-[#0B0B0B] !font-bold">
                    Mormaii Irecê
                  </h3>
                  <p className="text-xl md:text-2xl text-[#0B0B0B] !font-semibold">
                    👉 De 70 para 1.559 seguidores em menos de 2 semanas
                  </p>
                  <p className="text-base text-[#0B0B0B]/70">
                    Crescimento acelerado com posicionamento e conteúdo estratégico
                  </p>
                </div>

                <div className="flex justify-center">
                  <div className="bg-[#F4F4F4] rounded-2xl p-4 shadow-lg max-w-sm w-full">
                    <img
                      src="/images/mormaii.jpeg"
                      alt="Mormaii Irecê - 1.559 seguidores"
                      className="w-full h-auto rounded-lg"
                    />
                    <p className="text-center text-sm text-[#0B0B0B]/70 mt-2">1.559 seguidores</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Frase Final */}
          <div className="mt-12 text-center">
            <p className="text-2xl md:text-3xl text-[#0B0B0B] !font-bold">
              Esses resultados não são sorte.
            </p>
            <p className="text-2xl md:text-3xl text-[#0B0B0B] !font-bold">
              São estratégia aplicada no dia a dia.
            </p>
          </div>
        </div>
      </section>

      {/* Authority Section */}
      <section className="bg-white px-6 py-20 md:px-12 lg:px-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#0B0B0B] text-center mb-16 !font-bold">
            Resultados reais, não teoria
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border-2 border-[#0B0B0B] rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="text-5xl mb-4">📈</div>
              <h3 className="text-2xl text-[#0B0B0B] mb-2 !font-bold">+20 mil</h3>
              <p className="text-[#0B0B0B]/70">seguidores do zero</p>
            </div>

            <div className="bg-white border-2 border-[#0B0B0B] rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="text-5xl mb-4">💼</div>
              <h3 className="text-2xl text-[#0B0B0B] mb-2 !font-bold">Negócios</h3>
              <p className="text-[#0B0B0B]/70">Experiência com negócios locais</p>
            </div>

            <div className="bg-white border-2 border-[#0B0B0B] rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="text-5xl mb-4">⚖️</div>
              <h3 className="text-2xl text-[#0B0B0B] mb-2 !font-bold">Profissionais</h3>
              <p className="text-[#0B0B0B]/70">Médicos, advogados e marcas consolidadas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-[#F4C430] px-6 py-20 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#0B0B0B] text-center mb-16 !font-bold">
            O que você recebe
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[#FDF5E6] border-2 border-[#0B0B0B] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow">
              <div className="text-4xl mb-4">🏗️</div>
              <h3 className="text-xl text-[#0B0B0B] mb-2 !font-bold">Estrutura Completa</h3>
              <p className="text-[#0B0B0B]/70">Sistema de vendas do zero ao avançado</p>
            </div>

            <div className="bg-[#FDF5E6] border-2 border-[#0B0B0B] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow">
              <div className="text-4xl mb-4">⚙️</div>
              <h3 className="text-xl text-[#0B0B0B] mb-2 !font-bold">Automação</h3>
              <p className="text-[#0B0B0B]/70">Processos automáticos de vendas e captação de clientes</p>
            </div>

            <div className="bg-[#FDF5E6] border-2 border-[#0B0B0B] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl text-[#0B0B0B] mb-2 !font-bold">Conteúdo</h3>
              <p className="text-[#0B0B0B]/70">Estratégia de conteúdo que vende</p>
            </div>

            <div className="bg-[#FDF5E6] border-2 border-[#0B0B0B] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl text-[#0B0B0B] mb-2 !font-bold">Estratégia</h3>
              <p className="text-[#0B0B0B]/70">Plano personalizado para seu negócio</p>
            </div>

            <div className="bg-[#FDF5E6] border-2 border-[#0B0B0B] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl text-[#0B0B0B] mb-2 !font-bold">Treinamento</h3>
              <p className="text-[#0B0B0B]/70">Aprenda a escalar suas vendas com o instagram</p>
            </div>

            <div className="bg-[#FDF5E6] border-2 border-[#0B0B0B] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl text-[#0B0B0B] mb-2 !font-bold">Resultados</h3>
              <p className="text-[#0B0B0B]/70">Acompanhamento e otimização com análise de dados</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-[#F4C430] px-6 py-20 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#0B0B0B] text-center mb-4 !font-bold">
            Escolha seu plano
          </h2>
          <p className="text-center text-[#0B0B0B]/70 mb-16 text-lg">
            Invista na máquina de vendas do seu negócio
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Basic Plan */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all">
              <h3 className="text-2xl text-[#0B0B0B] mb-2 !font-bold">Básico</h3>
              <div className="mb-6">
                <span className="text-4xl text-[#0B0B0B] !font-bold">R$ 497</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-[#0B0B0B]/80">WhatsApp configurado (com 10 produtos ou serviços cadastrados no catálogo)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-[#0B0B0B]/80">Linklist</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-[#0B0B0B]/80">Ajustes no Instagram (Bio, destaques, posicionamento)</span>
                </li>
              </ul>
              <button onClick={() => window.open('https://wa.link/593v5a', '_blank')}
              className="w-full bg-[#0B0B0B] text-white py-4 rounded-full hover:scale-105 transition-transform">
                Começar Agora
              </button>
            </div>

            {/* Intermediate Plan */}
            <div className="bg-white border-4 border-[#0B0B0B] rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all relative">
              <h3 className="text-2xl text-[#0B0B0B] mb-2 !font-bold">Intermediário</h3>
              <div className="mb-6">
                <span className="text-4xl text-[#0B0B0B] !font-bold">R$ 1.197</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-[#0B0B0B]/80">Tudo do básico</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-[#0B0B0B]/80">Landing page</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-[#0B0B0B]/80">Estratégia de conteúdo (O que postar durante 30 dias para melhorar seu posicionamento)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-[#0B0B0B]/80">Gravação e edição de 12 postagens</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-[#0B0B0B]/80">Como utilizar o Chatgpt para otimizar seu dia e suas vendas (Script com 200 prompts prontos)</span>
                </li>
              </ul>
              <button onClick={() => window.open('https://wa.link/7hzimm', '_blank')}
               className="w-full bg-[#0B0B0B] text-white py-4 rounded-full hover:scale-105 transition-transform">
                Quero Este
              </button>
            </div>

            {/* Complete Plan */}
            <div className="bg-[#0B0B0B] text-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all">
              <h3 className="text-2xl mb-2 !font-bold">Completo</h3>
              <div className="mb-6">
                <span className="text-4xl !font-bold">R$ 1.999</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-2">
                  <span className="text-[#F4C430]">✓</span>
                  <span className="text-white/80">Tudo incluso</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F4C430]">✓</span>
                  <span className="text-white/80">Loja na Nuvemshop (Configuração de toda a loja, 30 produtos cadastrados, mentoria de como utilizar o nuvemshop da melhor forma)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F4C430]">✓</span>
                  <span className="text-white/80">Acompanhamento por 30 dias do instagram</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F4C430]">✓</span>
                  <span className="text-white/80">Utilização do Manychat para automação no atendimento (Instagram e Whatsapp)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F4C430]">✓</span>
                  <span className="text-white/80">Gravação e edição de +4 postagens</span>
                </li>
              </ul>
              <button onClick={() => window.open('https://wa.link/l0xdxf', '_blank')}
                className="w-full bg-white text-[#0B0B0B] py-4 rounded-full hover:scale-105 transition-transform !font-bold"
              >
                👉 QUERO MINHA MÁQUINA DE VENDAS
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Differential Section */}
      <section className="bg-white px-6 py-20 md:px-12 lg:px-20">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-2xl md:text-3xl text-[#0B0B0B] mb-4 !font-semibold">
            Você não está comprando um serviço
          </p>
          <p className="text-3xl md:text-4xl text-[#0B0B0B] !font-bold">
            Você está adquirindo um sistema de vendas
          </p>
        </div>
      </section>

      {/* Scarcity Section */}
      <section className="bg-[#0B0B0B] px-6 py-16 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-2xl md:text-3xl text-white mb-2 !font-semibold">
            ⚠️ Atendo poucos clientes por mês
          </p>
          <p className="text-lg text-white/70">
            Garanta sua vaga agora antes que esgotem
          </p>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-[#F4C430] px-6 py-20 md:px-12 lg:px-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#0B0B0B] mb-8 !font-bold">
            Pronto para vender todos os dias?
          </h2>
          <button onClick={() => window.open('https://wa.link/l0xdxf', '_blank')} 
            className="bg-[#0B0B0B] text-white px-12 py-5 rounded-full hover:scale-105 transition-transform shadow-2xl text-lg !font-bold">
            👉 FALAR NO WHATSAPP
          </button>
          <p className="text-[#0B0B0B]/70 mt-6">
            Resposta imediata
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B0B0B] text-white px-6 py-12 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-white/70">
            © 2026 - Todos os direitos reservados
          </p>
        </div>
      </footer>
    </div>
  );
}