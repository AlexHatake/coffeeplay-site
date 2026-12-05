import React from "react";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { PageHero } from "../components/PageHero";
import {
  COMPRAR_DESCRIPTION,
  COMPRAR_H1,
  COMPRAR_TITLE,
  faqs,
  plans,
  WHATSAPP_TEST,
} from "../content/site";
import { buildJsonLd } from "../seo/structuredData";

const crumbs = [
  { name: "Início", path: "/" },
  { name: "Comprar IPTV", path: "/comprar-iptv" },
];

const link = "text-[#C67C2E] font-semibold hover:underline";

export const ComprarIptvPage = () => {
  const need = faqs.find((item) => item.q.startsWith("O que preciso"));
  const receive = faqs.find((item) => item.q.startsWith("Como recebo"));
  const screens = faqs.find((item) => item.q.startsWith("Funciona"));
  const payment = faqs.find((item) => item.q.startsWith("Quais são"));

  return (
    <>
      <SEO
        title={COMPRAR_TITLE}
        description={COMPRAR_DESCRIPTION}
        path="/comprar-iptv"
        jsonLd={buildJsonLd("comprar", crumbs)}
      />
      <PageHero
        eyebrow="Comprar IPTV"
        title={COMPRAR_H1}
        intro="Veja o que você recebe, quanto custa cada período e como pedir. O atendimento é feito no WhatsApp, e você pode testar por 4 horas antes de pagar."
        breadcrumbs={crumbs}
        secondaryHref="/planos"
        secondaryLabel="Ver planos"
      />
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-3xl space-y-6 text-gray-700 leading-relaxed">
          <h2 className="text-3xl font-extrabold text-gray-900">O que você está comprando</h2>
          <p>
            O Coffee Play é um serviço de IPTV por assinatura, com filmes, séries e canais ao vivo, que funciona pela internet em Smart TV, TV Box, celular e computador. Você recebe um acesso e abre no aparelho ou no aplicativo que preferir.
          </p>
          {need ? <p>{need.a}</p> : null}
          <h2 className="text-3xl font-extrabold text-gray-900 pt-4">Quanto custa</h2>
          <p>Os valores abaixo são os mesmos da página de <Link to="/planos" className={link}>planos</Link>, sem multa e sem fidelidade:</p>
          <ul className="space-y-2">
            {plans.map((plan) => (
              <li key={plan.period}>
                <strong>{plan.offerName}:</strong> R$ {plan.totalLabel}
                {plan.save ? ` (${plan.save}, equivalente a R$ ${plan.monthlyLabel}/mês)` : ` (equivalente a R$ ${plan.monthlyLabel}/mês)`}
              </li>
            ))}
          </ul>
          {screens ? <p>{screens.a}</p> : null}
          <h2 className="text-3xl font-extrabold text-gray-900 pt-4">Como comprar, passo a passo</h2>
          <ol className="list-decimal pl-6 space-y-3">
            <li>Chame no WhatsApp pelo botão desta página e diga o período que quer.</li>
            <li>Peça o teste gratuito de 4 horas, se quiser conferir a qualidade e a grade de canais antes de pagar.</li>
            <li>Pague por PIX, cartão de crédito ou boleto quando decidir continuar.</li>
            <li>Receba os dados de acesso no WhatsApp ou no e-mail e abra no seu aparelho.</li>
          </ol>
          {receive ? <p>{receive.a}</p> : null}
          {payment ? <p>{payment.a}</p> : null}
          <p>
            A renovação é manual: o plano não renova sozinho, e você escolhe quando continuar. Antes de pagar, veja também os <Link to="/blog/iptv-e-seguro" className={link}>cuidados ao assinar um IPTV</Link> e como <Link to="/blog/como-escolher-iptv" className={link}>escolher um IPTV</Link>.
          </p>
          <h2 className="text-3xl font-extrabold text-gray-900 pt-4">Antes de comprar, confira o aparelho</h2>
          <p>
            Veja se o seu aparelho está na lista de <Link to="/instalacao" className={link}>instalação por dispositivo</Link>. Com o teste de 4 horas você confere se a imagem roda bem na sua internet e na sua TV. Dúvidas comuns estão na <Link to="/faq" className={link}>FAQ</Link>, e o <Link to="/teste-gratis" className={link}>teste grátis</Link> tem uma página só com o passo a passo.
          </p>
          <a
            href={WHATSAPP_TEST}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-[#C67C2E] hover:bg-[#A66624] text-white font-bold rounded-lg"
          >
            Comprar pelo WhatsApp
          </a>
        </div>
      </section>
    </>
  );
};
