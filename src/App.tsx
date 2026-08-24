import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { FormEvent, ReactNode, useEffect, useState } from 'react'

type Route = '/' | '/palvelut/' | '/kilpailutus/' | '/muut-palvelut/' | '/ota-yhteytta/'

const links: { label: string; href: Route }[] = [
  { label: 'Etusivu', href: '/' },
  { label: 'Palvelut', href: '/palvelut/' },
  { label: 'Kilpailutus', href: '/kilpailutus/' },
  { label: 'Muut palvelut', href: '/muut-palvelut/' },
  { label: 'Ota yhteyttä', href: '/ota-yhteytta/' },
]

const services = [
  { id: 'kilpailutus', title: 'Siivouskilpailutukset', href: '/kilpailutus/#prosessi' },
  { id: 'asiakirjat', title: 'Hankinta-asiakirjat', href: '/palvelut/#asiakirjat' },
  { id: 'laadunvalvonta', title: 'Laadunvalvonta', href: '/palvelut/#laadunvalvonta' },
  { id: 'analysointi', title: 'Nykytila-analysointi', href: '/palvelut/#nykytila' },
  { id: 'suunnitelmat', title: 'Siivoussuunnitelmat', href: '/palvelut/#suunnitelmat' },
  { id: 'koulutus', title: 'Koulutus ja opastus', href: '/muut-palvelut/#koulutus' },
]

function go(href: string) {
  const [path, hash] = href.split('#')
  window.history.pushState({}, '', path || '/')
  window.dispatchEvent(new PopStateEvent('popstate'))
  if (hash) window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 80)
  else window.scrollTo({ top: 0, behavior: 'instant' })
}

function Arrow() { return <span aria-hidden="true" className="text-2xl leading-none transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1">→</span> }

function Brand({ light = false }: { light?: boolean }) {
  return <a href="/" onClick={(e) => { e.preventDefault(); go('/') }} className={`font-display text-2xl tracking-tight ${light ? 'text-white' : 'text-deep'}`}>
    Siivous<span className="italic">Voitto</span>
  </a>
}

function Header({ route }: { route: Route }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const solid = route !== '/' || scrolled
  return <header className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${solid ? (route === '/' ? 'bg-deep/95 shadow-lg shadow-deep/10 backdrop-blur-md' : 'bg-sun/95 shadow-sm backdrop-blur-md') : ''}`}>
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 lg:px-8">
      <Brand light={route === '/'} />
      <nav className="hidden items-center gap-6 md:flex" aria-label="Päävalikko">
        {links.map((item) => <a key={item.href} href={item.href} onClick={(e) => { e.preventDefault(); go(item.href) }} className={`text-sm font-semibold transition hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime ${route === '/' ? 'text-white' : 'text-ink'}`}>{item.label}</a>)}
      </nav>
      <button onClick={() => setOpen(!open)} className={`grid h-11 w-11 place-items-center rounded-full border md:hidden ${route === '/' ? 'border-white/30 text-white' : 'border-ink/20 text-ink'}`} aria-expanded={open} aria-controls="mobile-menu" aria-label="Avaa valikko">
        <span className="text-xl">{open ? '×' : '☰'}</span>
      </button>
    </div>
    <AnimatePresence>{open && <motion.nav id="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="mx-4 rounded-3xl bg-white p-5 shadow-2xl md:hidden" aria-label="Mobiilivalikko">
      {links.map((item) => <a key={item.href} href={item.href} onClick={(e) => { e.preventDefault(); setOpen(false); go(item.href) }} className="block rounded-xl px-4 py-3 font-semibold hover:bg-mist focus-visible:bg-mist focus-visible:outline-none">{item.label}</a>)}
    </motion.nav>}</AnimatePresence>
  </header>
}

function Footer() { return <footer className="bg-deep px-5 pb-8 pt-14 text-white lg:px-8">
  <div className="mx-auto grid max-w-7xl gap-10 border-b border-white/15 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
    <div><Brand light /><p className="mt-4 max-w-sm text-sm leading-6 text-white/70">Selkeää siisteyttä, asiallista asennetta ja sujuvaa puhtaanapitoa.</p></div>
    <div><p className="font-semibold">SiivousVoitto Oy</p><p className="mt-3 text-sm text-white/70">Porvoo</p><a className="mt-2 block text-sm text-lime underline-offset-4 hover:underline" href="mailto:mira.wallenius@siivousvoitto.fi">mira.wallenius@siivousvoitto.fi</a></div>
    <div className="flex flex-wrap content-start gap-x-4 gap-y-2">{links.map((item) => <a key={item.href} href={item.href} onClick={(e) => { e.preventDefault(); go(item.href) }} className="text-sm text-white/75 hover:text-lime focus-visible:outline-2 focus-visible:outline-lime">{item.label}</a>)}</div>
  </div>
  <p className="mx-auto max-w-7xl pt-7 text-xs leading-5 text-white/45">Tämä on itsenäisesti laadittu verkkosivuluonnos, eikä se ole yrityksen virallinen verkkosivusto.</p>
</footer> }

function FinalCta({ title = 'Katsotaan yhdessä, mikä palvelee kohdetta parhaiten.' }: { title?: string }) { return <section className="px-5 py-18 lg:px-8 lg:py-24">
  <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-lime px-7 py-12 md:px-12 md:py-16">
    <div className="relative max-w-3xl overflow-hidden"><div className="absolute -right-28 -top-32 hidden h-72 w-72 rounded-full border-[32px] border-white/35 md:block" /><h2 className="relative font-display text-4xl leading-tight text-deep md:text-6xl">{title}</h2><p className="relative mt-5 max-w-xl text-lg leading-7 text-deep/75">Ota yhteyttä, kun haluat keskustella puhdistuspalvelujen järjestämisestä, kehittämisestä tai laadun varmistamisesta.</p><a href="/ota-yhteytta/" onClick={(e) => { e.preventDefault(); go('/ota-yhteytta/') }} className="relative mt-8 inline-flex min-h-12 items-center rounded-full bg-deep px-6 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-ink focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-deep">Ota yhteyttä <span className="ml-3">→</span></a></div>
  </div>
</section> }

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) { const reduced = useReducedMotion(); return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: .55, ease: 'easeOut' }}>{children}</motion.div> }

function Home() { return <>
  <section className="relative min-h-[760px] overflow-hidden bg-deep text-white md:min-h-screen"><img src="/images/siivousvoitto-finland.jpg" alt="Suomalainen järvimaisema" className="absolute inset-0 z-0 h-full w-full object-cover" /><div className="absolute inset-0 z-10 bg-deep/35 lg:bg-transparent" /><div className="absolute inset-0 z-10 bg-[linear-gradient(105deg,rgba(5,26,31,.94),rgba(7,43,48,.72)_55%,rgba(5,26,31,.4))]" /><Header route="/" />
    <div className="relative z-20 mx-auto flex min-h-[760px] max-w-7xl items-end px-5 pb-18 pt-38 lg:min-h-screen lg:px-8 lg:pb-24"><motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="max-w-4xl"><h1 className="font-display text-5xl leading-[.98] md:text-7xl lg:text-8xl">Selkeää siisteyttä, asiallista asennetta, sujuvaa puhtaanapitoa</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-white/85">Asiantuntijapalveluja puhdistuspalvelujen järjestämiseen ja kehittämiseen.</p><div className="mt-9 flex flex-wrap gap-3"><a href="/palvelut/" onClick={(e) => { e.preventDefault(); go('/palvelut/') }} className="inline-flex min-h-12 items-center rounded-full bg-lime px-6 font-semibold text-deep transition hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-lime">Tutustu palveluihin <span className="ml-3">→</span></a><a href="/ota-yhteytta/" onClick={(e) => { e.preventDefault(); go('/ota-yhteytta/') }} className="inline-flex min-h-12 items-center rounded-full border border-white/35 px-6 font-semibold transition hover:bg-white/10 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white">Ota yhteyttä</a></div></motion.div></div>
  </section>
  <section className="px-5 py-18 lg:px-8 lg:py-28"><Reveal className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center"><div><h2 className="font-display text-4xl leading-tight md:text-6xl">Puhtaanapidon ratkaisuja yhdessä asiakkaan kanssa.</h2><p className="mt-6 max-w-xl text-lg leading-8 text-ink/75">SiivousVoitto Oy on perustettu vuonna 1991. Vuodesta 2005 yritys on keskittynyt siivouksen konsultointi- ja asiantuntijapalveluihin.</p><p className="mt-4 max-w-xl leading-7 text-ink/70">Asiantuntijuus pohjautuu yli 20 vuoden työkokemukseen puhdistuspalvelujen johtamis-, tuottamis- ja kehittämistyöstä yksityisellä ja julkisella sektorilla.</p></div><div className="relative"><div className="absolute -left-4 top-9 h-36 w-36 rounded-full bg-lime md:-left-10" /><img src="/images/siivousvoitto-finland.jpg" alt="Järvimaisema Suomessa" className="relative ml-auto h-75 w-[86%] rounded-[2rem] object-cover shadow-xl md:h-96" /></div></Reveal></section>
  <section className="bg-sage px-5 py-18 lg:px-8 lg:py-24"><div className="mx-auto max-w-7xl"><Reveal><h2 className="max-w-3xl font-display text-4xl leading-tight md:text-6xl">Asiantuntemusta puhdistuspalvelujen kaikkiin vaiheisiin.</h2></Reveal><div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{services.map((service) => <a key={service.id} href={service.href} onClick={(e) => { e.preventDefault(); go(service.href) }} className="group flex min-h-32 items-center justify-between rounded-2xl bg-white p-6 text-xl font-semibold shadow-sm transition hover:-translate-y-1 hover:bg-deep hover:text-white focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-deep"><span>{service.title}</span><Arrow /></a>)}</div></div></section>
  <section className="px-5 py-18 lg:px-8 lg:py-28"><div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2"><Reveal className="rounded-[2rem] bg-deep p-8 text-white md:p-12"><h2 className="font-display text-4xl leading-tight md:text-5xl">Hallittu puhtaanapito on taloudellista.</h2><p className="mt-6 max-w-lg leading-7 text-white/75">Kun puhdistuspalvelut suunnitellaan tarkoituksenmukaisesti, siivouksen kustannus vastaa tavoiteltua laatua.</p><a href="/palvelut/#nykytila" onClick={(e) => { e.preventDefault(); go('/palvelut/#nykytila') }} className="mt-9 inline-flex font-semibold text-lime hover:text-white focus-visible:outline-2 focus-visible:outline-lime">Tutustu asiantuntijapalveluihin <span className="ml-3">→</span></a></Reveal><Reveal className="rounded-[2rem] bg-sun p-8 md:p-12"><h2 className="font-display text-4xl leading-tight md:text-5xl">Kilpailutuksessa kokonaisuus ratkaisee.</h2><p className="mt-6 max-w-lg leading-7 text-ink/70">SiivousVoitto auttaa hankinnan kilpailutuksen järjestämisessä aina palvelukuvauksesta sopimusneuvotteluihin.</p><a href="/kilpailutus/" onClick={(e) => { e.preventDefault(); go('/kilpailutus/') }} className="mt-9 inline-flex font-semibold text-ink hover:text-deep focus-visible:outline-2 focus-visible:outline-deep">Katso kilpailutusprosessi <span className="ml-3">→</span></a></Reveal></div></section>
  <section className="bg-white px-5 py-18 lg:px-8 lg:py-24"><Reveal className="mx-auto max-w-4xl text-center"><p className="break-words font-display text-2xl leading-tight md:text-4xl">“Edellytämme puhtausalan puitesopimuskonsulteiltamme ammatillista koulutustaustaa ja pitkää kokemusta alalta. SiivousVoitto Oy on yksi meidän sopimuskumppaneistamme.”</p><p className="mt-6 text-sm font-semibold text-ink/65">Viivi Salonen, Toimitilapalvelut-ryhmän päällikkö · Senaatti-kiinteistöt</p></Reveal></section>
  <FinalCta /></>
}

const serviceItems = [
  ['kilpailutus', 'Siivouskilpailutukset', 'Tarjouspyyntöasiakirjoista sopimukseen – yksityisille yrityksille ja julkiselle sektorille.'],
  ['asiakirjat', 'Hankintaan liittyvät asiakirjat', 'Esimerkiksi siivouspalvelukuvausten laadinta ja laadullisten kriteerien määrittäminen.'],
  ['laadunvalvonta', 'Sopimuksen aikainen laadunvalvonta', 'Laadunvalvonta ja asiantuntijapalvelut sopimusaikana.'],
  ['nykytila', 'Nykytila-analysointi', 'Puhdistuspalvelujen nykytila-analysointi kehittämistoimenpiteineen yrityksille, yhteisöille ja kunnille.'],
  ['suunnitelmat', 'Siivoussuunnitelmat', 'Siivoussuunnitelmat ja pohjakuvien väritykset.'],
  ['koulutus', 'Koulutus ja opastus', 'Koulutus ja opastus yrityksissä ja oppilaitoksissa.'],
  ['tarjoukset', 'Siivoustarjousten laadinta', 'Siivoustarjousten laadinta yksityisille yrityksille ja yhteisöille.'],
  ['ongelmat', 'Ongelmatilanteiden selvittäminen', 'Laadullisten ongelmien ja pintamateriaalien hoito-ongelmien selvittäminen.'],
]

function PageHero({ title, children }: { title: string; children: string }) { return <section className="relative overflow-hidden bg-sun px-5 pb-16 pt-36 lg:px-8 lg:pb-24"><Header route={(window.location.pathname.endsWith('/') ? window.location.pathname : `${window.location.pathname}/`) as Route} /><div className="absolute -right-24 top-18 h-80 w-80 rounded-full border-[42px] border-sage" /><div className="relative mx-auto max-w-7xl"><h1 className="max-w-4xl font-display text-5xl leading-tight text-deep md:text-7xl">{title}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-ink/75">{children}</p></div></section> }

function ServicesPage() { return <><PageHero title="Palvelut">Asiantuntemusta puhdistuspalvelujen järjestämiseen ja kehittämiseen.</PageHero><section className="px-5 py-18 lg:px-8 lg:py-24"><div className="mx-auto max-w-7xl"><p className="max-w-3xl text-xl leading-8 text-ink/75">Kiinteistön tilojen huolto- ja ylläpitokustannukset ovat merkittäviä vuositasolla. Hallittu ja suunniteltu puhtaanapito on taloudellista, ja siivouksen kustannus vastaa tarkoituksenmukaista laatua.</p><div className="mt-12 grid gap-4 md:grid-cols-2">{serviceItems.map(([id, title, text], index) => <Reveal key={id}><article id={id} className={`h-full scroll-mt-24 rounded-3xl p-7 md:p-8 ${index % 3 === 0 ? 'bg-deep text-white' : index % 3 === 1 ? 'bg-sage' : 'bg-white shadow-sm'}`}><span className="grid h-10 w-10 place-items-center rounded-full bg-lime font-semibold text-deep">0{index + 1}</span><h2 className="mt-7 font-display text-3xl leading-tight">{title}</h2><p className={`mt-4 leading-7 ${index % 3 === 0 ? 'text-white/75' : 'text-ink/70'}`}>{text}</p></article></Reveal>)}</div></div></section><section className="bg-sage px-5 py-18 lg:px-8 lg:py-24"><div className="mx-auto max-w-7xl"><Reveal><h2 className="font-display text-4xl leading-tight md:text-6xl">Näin yhteistyö alkaa</h2></Reveal><div className="mt-10 grid gap-4 md:grid-cols-3">{['01', '02', '03'].map((step) => <Reveal key={step}><article className="min-h-48 rounded-3xl bg-white p-7 shadow-sm md:p-8"><span className="text-sm font-bold text-ink/45">{step}</span><p className="mt-12 text-sm text-ink/45">[Teksti tähän]</p></article></Reveal>)}</div></div></section><FinalCta title="Suunnitellaan puhtaanapito tarkoituksenmukaiseksi." /></> }

const process = ['Kohteen siivouksen palvelukuvaus ja siivousohjelman laadinta', 'Tarjouspyyntöasiakirjojen laadinta', 'Hankintailmoitukset', 'Kohteen esittelykierrokset', 'Tarjousvaiheen aikainen yhteydenpito tarjoajiin', 'Tarjousten vertailu', 'Sopimusasiakirjojen laadinta', 'Avustaminen sopimusneuvotteluissa']
function TenderPage() { return <><PageHero title="Kilpailutus">Siivouspalvelujen hankintaan kilpailutuksen järjestäminen.</PageHero><section id="prosessi" className="scroll-mt-20 px-5 py-18 lg:px-8 lg:py-24"><div className="mx-auto max-w-7xl"><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><Reveal><h2 className="font-display text-4xl leading-tight md:text-5xl">Selkeä prosessi hankinnan tueksi.</h2><p className="mt-6 leading-8 text-ink/75">Julkinen hankintalaki edellyttää tavara- ja palveluhankinnoissa julkista kilpailutusta, mikäli hankinta ylittää kansalliset kynnysarvot. Yksityisten yritysten siivoushankinta ei ole sidottu julkisen hankinnan määräyksiin.</p></Reveal><div className="border-l border-ink/15 pl-6 md:pl-10">{process.map((item, index) => <Reveal key={item} className="relative pb-8 last:pb-0"><span className="absolute -left-[2.13rem] grid h-8 w-8 place-items-center rounded-full bg-lime text-sm font-bold text-deep md:-left-[3.16rem]">{index + 1}</span><p className="text-xl font-semibold leading-7">{item}</p></Reveal>)}</div></div><Reveal className="mt-12 rounded-[2rem] bg-sage p-8 md:p-12"><h2 className="font-display text-3xl">Sopimuskauden asiantuntijapalvelut</h2><p className="mt-4 max-w-2xl leading-7 text-ink/75">Lisäksi tehdään sopimuksen aikaista asiantuntijapalvelua ja laadunvalvontaa, joilla varmistetaan sopimuksen mukainen palvelutoiminta ja puhtauden laatu.</p></Reveal></div></section><FinalCta title="Tuodaan kilpailutukseen selkeyttä ja osaamista." /></> }

function OtherServicesPage() { return <><PageHero title="Muut palvelut">Puhtauden omavalvontaan liittyviä asiantuntijapalveluja.</PageHero><section className="px-5 py-18 lg:px-8 lg:py-24"><div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2"><Reveal><article id="atp" className="h-full scroll-mt-24 rounded-[2rem] bg-deep p-8 text-white md:p-12"><div className="text-5xl text-lime">✦</div><h2 className="mt-12 font-display text-4xl">Pintapuhtauden mittaaminen</h2><p className="mt-5 text-lg leading-8 text-white/75">Pintapuhtauden mittaaminen ATP-menetelmällä ja puhtaustasojen raportointi.</p></article></Reveal><Reveal><article id="koulutus" className="h-full scroll-mt-24 rounded-[2rem] bg-sage p-8 md:p-12"><div className="text-5xl text-deep">↗</div><h2 className="mt-12 font-display text-4xl">Koulutukset asiakkaan toiveiden mukaan</h2><p className="mt-5 text-lg leading-8 text-ink/75">Siivous- ja puhtaanapidon koulutukset asiakkaan toiveiden mukaan.</p></article></Reveal></div></section><FinalCta title="Varmistetaan puhtauden laatu käytännössä." /></> }

function ContactPage() { const [sent, setSent] = useState(false); function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSent(true) } return <><PageHero title="Ota yhteyttä">Keskustellaan puhdistuspalvelujen järjestämisestä, kehittämisestä tai laadun varmistamisesta.</PageHero><section className="px-5 py-18 lg:px-8 lg:py-24"><div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.8fr_1.2fr]"><Reveal><h2 className="font-display text-4xl leading-tight">SiivousVoitto Oy</h2><p className="mt-5 text-lg text-ink/70">Porvoo</p><a href="mailto:mira.wallenius@siivousvoitto.fi" className="mt-7 inline-block text-lg font-semibold text-ink underline decoration-lime decoration-4 underline-offset-4 hover:text-deep focus-visible:outline-2 focus-visible:outline-deep">mira.wallenius@siivousvoitto.fi</a></Reveal><Reveal>{sent ? <div role="status" className="rounded-[2rem] bg-lime p-10 text-deep"><div className="grid h-13 w-13 place-items-center rounded-full bg-deep text-2xl text-white">✓</div><h2 className="mt-8 font-display text-4xl">Yhteydenotto lähetetty</h2><p className="mt-4 max-w-md leading-7">Tämä on sivustoluonnoksen esittelytila: viestiä ei ole lähetetty sähköpostiin.</p><button onClick={() => setSent(false)} className="mt-8 min-h-11 rounded-full bg-deep px-5 font-semibold text-white hover:bg-ink focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-deep">Lähetä uusi viesti</button></div> : <form onSubmit={submit} className="rounded-[2rem] bg-white p-7 shadow-sm md:p-10"><div className="grid gap-6 sm:grid-cols-2"><Field label="Nimi" name="name" autoComplete="name" required /><Field label="Sähköposti" name="email" type="email" autoComplete="email" required /><Field label="Aihe" name="subject" className="sm:col-span-2" /><label className="sm:col-span-2"><span className="font-semibold">Viesti <span aria-hidden="true">*</span></span><textarea required name="message" rows={5} className="mt-2 w-full rounded-xl border bg-mist px-4 py-3 outline-none transition focus:border-ink focus:ring-3 focus:ring-lime" /></label></div><button className="mt-7 min-h-12 rounded-full bg-deep px-6 font-semibold text-white transition hover:bg-ink focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-deep">Lähetä yhteydenotto <span className="ml-2">→</span></button><p className="mt-4 text-sm text-ink/55">Lomake on tämän prototyypin esittelytoiminto; se ei lähetä sähköpostia.</p></form>}</Reveal></div></section><FinalCta title="Asiantuntemusta puhdistuspalvelujen tueksi." /></> }

function Field({ label, name, type = 'text', autoComplete, required = false, className = '' }: { label: string; name: string; type?: string; autoComplete?: string; required?: boolean; className?: string }) { return <label className={className}><span className="font-semibold">{label} {required && <span aria-hidden="true">*</span>}</span><input name={name} type={type} autoComplete={autoComplete} required={required} className="mt-2 min-h-12 w-full rounded-xl border bg-mist px-4 outline-none transition focus:border-ink focus:ring-3 focus:ring-lime" /></label> }

function App() { const [route, setRoute] = useState<Route>((window.location.pathname.endsWith('/') ? window.location.pathname : `${window.location.pathname}/`) as Route); useEffect(() => { const sync = () => setRoute((window.location.pathname.endsWith('/') ? window.location.pathname : `${window.location.pathname}/`) as Route); window.addEventListener('popstate', sync); return () => window.removeEventListener('popstate', sync) }, []); const page = route === '/palvelut/' ? <ServicesPage /> : route === '/kilpailutus/' ? <TenderPage /> : route === '/muut-palvelut/' ? <OtherServicesPage /> : route === '/ota-yhteytta/' ? <ContactPage /> : <Home />; return <><main>{page}</main><Footer /></> }

export default App
