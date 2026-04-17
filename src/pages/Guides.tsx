import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Lightbulb, Repeat, Star, XCircle } from 'lucide-react';
import { Comparison, subscribeToComparisons } from '../services/comparisonService';

export default function Guides() {
  const [comparisons, setComparisons] = useState<Comparison[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeToComparisons((data) => {
      setComparisons(data);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-[11px] uppercase tracking-widest font-bold text-brand-primary mb-4 italic">Conteúdo</div>
        <h1 className="font-display text-4xl lg:text-6xl italic leading-tight mb-12">
          Como escolher os melhores produtos <br className="hidden lg:block" />
          para sua casa <span className="text-brand-primary">(Guia completo)</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-16 items-start mb-20">
          <section className="space-y-6 text-muted text-lg leading-relaxed">
            <p>
              Na hora de comprar produtos para casa, é comum ficar em dúvida entre tantas opções disponíveis. Pensando nisso, criamos este guia simples para te ajudar a escolher os melhores itens com base em custo-benefício, qualidade e praticidade no dia a dia.
            </p>
            <p>
              Antes de tudo, é importante avaliar o que realmente faz diferença na sua rotina. Produtos que economizam tempo, facilitam a organização ou melhoram o conforto da casa tendem a ser os mais vantajosos. Nem sempre o mais caro é o melhor — o segredo está no equilíbrio entre preço e utilidade.
            </p>
          </section>

          <aside className="bg-white p-8 border border-gray-100 shadow-sm rounded-sm">
            <h2 className="text-ink font-display text-xl italic mb-6 border-b border-brand-primary/20 pb-2">
              Como selecionamos os produtos indicados:
            </h2>
            <ul className="space-y-4">
              {[
                "Avaliações positivas na Amazon",
                "Melhor custo-benefício",
                "Funcionalidade no dia a dia",
                "Boa durabilidade",
                "Facilidade de uso"
              ].map((item) => (
                <li key={item} className="flex items-center space-x-3 text-sm text-gray-700">
                  <CheckCircle2 size={18} className="text-brand-primary shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        {/* Section: Dicas Reais */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-brand-primary/10 p-2 rounded-full text-brand-primary">
              <Lightbulb size={24} />
            </div>
            <h2 className="font-display text-3xl italic text-ink">Dicas Reais da Thay</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 border-l-4 border-brand-primary shadow-sm group hover:shadow-md transition-shadow">
              <p className="font-serif italic text-ink leading-relaxed">
                "Sempre que vir um produto com 'frete grátis' e 'prime', verifique se o preço não subiu muito. Às vezes o frete normal sai mais em conta se o preço base for bem menor!"
              </p>
            </div>
            <div className="bg-white p-6 border-l-4 border-brand-primary shadow-sm group hover:shadow-md transition-shadow">
              <p className="font-serif italic text-ink leading-relaxed">
                "Leia pelo menos 3 avaliações de 1 estrela. Muitas vezes o defeito é apenas mau uso, mas outras vezes é um alerta real sobre a durabilidade do produto."
              </p>
            </div>
          </div>
        </section>

        {/* Section: Comparações */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-brand-primary/10 p-2 rounded-full text-brand-primary">
              <Repeat size={24} />
            </div>
            <h2 className="font-display text-3xl italic text-ink">Comparações: Vale a troca?</h2>
          </div>
          
          <div className="space-y-12">
            {comparisons.length > 0 ? (
              comparisons.map((c) => (
                <div key={c.id} className="bg-white border border-gray-100 overflow-hidden shadow-sm">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Opção A: O que evitar/trocar */}
                    <div className="p-8 border-b md:border-b-0 md:border-r border-gray-100 relative group">
                      <div className="absolute top-4 left-4 z-10 bg-red-500 text-white text-[10px] uppercase font-bold px-3 py-1 flex items-center space-x-1">
                        <XCircle size={12} />
                        <span>Evite / Troque</span>
                      </div>
                      <div className="aspect-square bg-gray-50 mb-6 overflow-hidden">
                        <img 
                          src={c.avoidImage} 
                          alt={c.avoidTitle} 
                          className="w-full h-full object-cover opacity-60 grayscale"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <h3 className="font-display text-xl mb-4 italic text-ink">{c.avoidTitle}</h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {c.avoidDesc}
                      </p>
                    </div>

                    {/* Opção B: O que escolher */}
                    <div className="p-8 bg-brand-bg/20 relative group">
                      <div className="absolute top-4 left-4 z-10 bg-brand-primary text-ink text-[10px] uppercase font-bold px-3 py-1 flex items-center space-x-1">
                        <CheckCircle2 size={12} />
                        <span>Escolha Melhor</span>
                      </div>
                      <div className="aspect-square bg-white mb-6 overflow-hidden shadow-inner">
                        <img 
                          src={c.chooseImage} 
                          alt={c.chooseTitle} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <h3 className="font-display text-xl mb-4 italic text-ink">{c.chooseTitle}</h3>
                      <p className="text-sm text-muted leading-relaxed italic font-serif">
                        <strong>Por que é melhor?</strong> {c.whyBetter}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center border-2 border-dashed border-gray-100 rounded-lg">
                <p className="text-muted font-serif italic text-sm">Nenhuma comparação cadastrada ainda.</p>
              </div>
            )}
          </div>
        </section>

        {/* Section: Recomendações */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-brand-primary/10 p-2 rounded-full text-brand-primary">
              <Star size={24} />
            </div>
            <h2 className="font-display text-3xl italic text-ink">Recomendações de Ouro</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { title: "Cozinha Prática", desc: "Itens que agilizam o preparo das refeições." },
              { title: "Faxina Rápida", desc: "Mops e acessórios que poupam sua coluna." },
              { title: "Organização", desc: "Caixas e colmeias que realmente funcionam." }
            ].map((rec) => (
              <div key={rec.title} className="bg-white p-6 border border-gray-100 rounded-lg text-center">
                <h4 className="font-display text-lg italic text-ink mb-2">{rec.title}</h4>
                <p className="text-xs text-muted leading-relaxed">{rec.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 p-10 bg-ink text-white rounded-sm flex flex-col items-center text-center">
          <h3 className="font-display text-2xl italic mb-4">Pronta para transformar sua casa?</h3>
          <p className="text-white/70 max-w-xl mb-8">
            Nosso objetivo é indicar apenas produtos que realmente valem a pena. Todos os itens disponíveis em nossa vitrine foram escolhidos com cuidado para garantir praticidade, economia e qualidade para você.
          </p>
          <Link 
            to="/" 
            className="group flex items-center space-x-3 bg-brand-primary text-ink px-8 py-4 rounded-full font-sans text-xs font-bold uppercase tracking-widest hover:bg-white transition-all transform hover:scale-105"
          >
            <span>Ver produtos recomendados</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
