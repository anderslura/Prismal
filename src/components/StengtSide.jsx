/* Forside mens Prismal legges ned — ingen registrering eller kjøp */
export default function StengtSide({ onLoggInn, innlogget }) {
  return (
    <section className="stengt">
      <h1>Prismal er stengt for nye kunder</h1>
      <p>Tjenesten legges ned, og det er ikke lenger mulig å registrere seg eller kjøpe abonnement.</p>
      <p>Har du allerede konto, kan du logge inn frem til tjenesten stenges helt.</p>
      <button className="l2-cta" onClick={onLoggInn}>{innlogget ? 'Åpne Prismal' : 'Logg inn'}</button>
      <p className="stengt-kontakt">
        Spørsmål? Skriv til <a href="mailto:kontakt@prismal.no">kontakt@prismal.no</a>.
      </p>
      <p>Takk til alle som har brukt Prismal.</p>
    </section>
  )
}
