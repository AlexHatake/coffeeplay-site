import React from "react";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { PageHero } from "../components/PageHero";
import { faqs, plans, TESTE_DESCRIPTION, TESTE_H1, TESTE_TITLE, WHATSAPP_TEST } from "../content/site";
import { buildJsonLd } from "../seo/structuredData";

const crumbs = [
  { name: "Início", path: "/" },
  { name: "Teste grátis", path: "/teste-gratis" },
];

const link = "text-[#C67C2E] font-semibold hover:underline";

export const TesteGratisPage = () => {
  const screens = faqs.find((item) => item.q.startsWith("Funciona"));

  return (
    <>
      <SEO title={TESTE_TITLE} description={TESTE_DESCRIPTION} path="/teste-gratis" jsonLd={buildJsonLd("teste", crumbs)} />
      <PageHero
        eyebrow="Teste grátis"
        title={TESTE_H1}
        intro="Peça o teste no WhatsApp e receba o acesso na hora, no WhatsApp ou no e-mail. São 4 horas grátis para conferir a imagem e a grade de canais no seu aparelho, antes de pagar qualquer plano."
        breadcrumbs={crumbs}
        secondaryHref="/planos"
        secondaryLabel="Ver planos"
      />
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-3xl space-y-6 text-gray-700 leading-relaxed">
          <h2 className="text-3xl font-extrabold text-gray-900">Como pedir o teste IPTV de 4 horas</h2>
          <ol className="list-decimal pl-6 space-y-3">
            <li>Deixe o aparelho pronto: internet de no mínimo 10 Mega e um aplicativo de IPTV instalado. Veja o caminho de cada aparelho em <Link to="/instalacao" className={link}>instalação</Link> e exemplos de <Link to="/apps" className={link}>aplicativos</Link>.</li>
            <li>Chame no WhatsApp pelo botão de teste e diga em qual aparelho você vai assistir.</li>
            <li>Receba os dados no WhatsApp ou no e-mail. O envio é imediato e automático.</li>
            <li>Digite os dados no aplicativo e abra os canais, filmes e séries que você costuma ver.</li>
          </ol>
          <h2 className="text-3xl font-extrabold text-gray-900 pt-4">O que você recebe</h2>
          <p>
            Você recebe os dados de acesso: um link M3U ou um conjunto de servidor, usuário e senha. Se não sabe qual é o seu, veja a diferença entre <Link to="/blog/m3u-ou-xtream-codes" className={link}>M3U e Xtream Codes</Link>.
          </p>
          <p>
            O site não publica uma lista de canais do teste. Por isso, use as 4 horas para procurar o que a sua casa assiste de verdade.
          </p>
          <h2 className="text-3xl font-extrabold text-gray-900 pt-4">O que conferir nas 4 horas</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Seus canais, filmes e séries preferidos aparecem e abrem.</li>
            <li>A imagem fica firme no horário em que você costuma assistir.</li>
            <li>O som acompanha a imagem.</li>
            <li>O aplicativo responde bem no seu aparelho.</li>
          </ul>
          <p>
            O guia <Link to="/blog/o-que-testar-no-teste-gratis-de-iptv" className={link}>o que testar no teste grátis</Link> traz um roteiro completo. Se a imagem cortar, <Link to="/blog/iptv-travando" className={link}>IPTV travando</Link> ajuda a separar rede, tela extra e aparelho. Se a lista ou o login falhar, veja <Link to="/blog/iptv-nao-abre" className={link}>IPTV não abre</Link>.
          </p>
          <h2 className="text-3xl font-extrabold text-gray-900 pt-4">Dúvidas sobre o teste</h2>
          <h3 className="text-xl font-bold text-gray-900 pt-2">Dá para receber o teste de IPTV pelo e-mail?</h3>
          <p>
            Sim. O pedido é feito no WhatsApp, e os dados chegam no WhatsApp ou no e-mail. Se prefere o e-mail, avise na conversa e informe o endereço. Se a mensagem não aparecer, olhe também a caixa de spam.
          </p>
          <h3 className="text-xl font-bold text-gray-900 pt-2">Preciso pagar alguma coisa para testar?</h3>
          <p>
            Não. O teste é gratuito e serve para você avaliar antes de assinar. O pagamento só entra se você escolher um plano.
          </p>
          <h3 className="text-xl font-bold text-gray-900 pt-2">Existe teste de 24 horas?</h3>
          <p>
            O teste publicado no site é de 4 horas. Para aproveitar melhor, peça quando já puder sentar e assistir.
          </p>
          <h3 className="text-xl font-bold text-gray-900 pt-2">Funciona na TV Box, na Smart TV e no celular?</h3>
          <p>
            Sim, e também no computador. Faça o teste no aparelho em que você vai assistir no dia a dia, porque o resultado pode mudar de um para outro.
          </p>
          <h3 className="text-xl font-bold text-gray-900 pt-2">Posso testar em duas TVs ao mesmo tempo?</h3>
          {screens ? <p>{screens.a}</p> : null}
          <p>
            Por isso, abra o teste em um aparelho de cada vez. O guia <Link to="/blog/iptv-em-duas-tvs" className={link}>IPTV em duas TVs</Link> explica como funcionam as telas.
          </p>
          <p>
            Outras respostas estão na <Link to="/faq" className={link}>FAQ</Link>.
          </p>
          <h2 className="text-3xl font-extrabold text-gray-900 pt-4">Gostou? Quanto custa para continuar</h2>
          <ul className="space-y-2">
            {plans.map((plan) => (
              <li key={plan.period}>
                {plan.offerName}: R$ {plan.totalLabel}
                {plan.save ? ` (${plan.save}, equivalente a R$ ${plan.monthlyLabel}/mês)` : ` (equivalente a R$ ${plan.monthlyLabel}/mês)`}
              </li>
            ))}
          </ul>
          <p>
            Os planos não têm multa nem fidelidade, e a renovação é manual. O pagamento é por PIX, cartão de crédito ou boleto. Compare os períodos em <Link to="/planos" className={link}>planos</Link> ou veja o passo a passo para <Link to="/comprar-iptv" className={link}>comprar IPTV</Link>.
          </p>
          <a
            href={WHATSAPP_TEST}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-[#C67C2E] hover:bg-[#A66624] text-white font-bold rounded-lg"
          >
            Pedir teste de 4 horas
          </a>
        </div>
      </section>
    </>
  );
};
