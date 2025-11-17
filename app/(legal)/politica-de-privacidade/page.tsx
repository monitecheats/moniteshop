export default function PrivacyPage() {
  return (
    <div className="prose prose-invert max-w-3xl">
      <h1>Política de Privacidade</h1>
      <p>
        Valorizamos sua privacidade. Coletamos apenas informações necessárias para criar sua conta, processar pedidos e garantir
        a segurança da plataforma.
      </p>
      <h2>Dados coletados</h2>
      <p>Nome, email, senha (armazenada com hash) e confirmações de aceite de termos e política de privacidade.</p>
      <h2>Uso dos dados</h2>
      <p>Os dados são usados para autenticação, histórico de pedidos e comunicação sobre sua conta.</p>
      <h2>Compartilhamento</h2>
      <p>Não vendemos nem compartilhamos seus dados com terceiros, exceto quando exigido por lei.</p>
      <h2>Segurança</h2>
      <p>Adotamos boas práticas de segurança, incluindo hash de senha e sessões protegidas.</p>
    </div>
  );
}
