import PrismalLogo from './PrismalLogo.jsx'

/* Vises for alle besøkende etter at Prismal ble lagt ned (des. 2026).
   Frittstående: ingen innlogging eller databasekall. */
export default function NedlagtSide() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo"><PrismalLogo /></div>
        </div>
      </header>
      <main className="app-main app-main--landing">
        <section className="stengt">
          <h1>Prismal er lagt ned</h1>
          <p>Tjenesten er avsluttet, og det er ikke lenger mulig å logge inn, registrere seg eller lage tilbud.</p>
          <p className="stengt-kontakt">
            Har du vært kunde og trenger hjelp? Skriv til <a href="mailto:kontakt@prismal.no">kontakt@prismal.no</a>.
          </p>
          <p>Takk til alle som har brukt Prismal.</p>
        </section>
      </main>
      <footer className="app-footer">
        <p>© {new Date().getFullYear()} Hjelpeportalen AS · Org.nr 937141319 · prismal.no</p>
        <p style={{ marginTop: '4px', fontSize: '0.78rem' }}>
          <a href="/personvern/" style={{ color: 'inherit' }}>Personvernerklæring</a>
          {' · '}
          <a href="/vilkar/" style={{ color: 'inherit' }}>Vilkår for bruk</a>
        </p>
      </footer>
    </div>
  )
}
