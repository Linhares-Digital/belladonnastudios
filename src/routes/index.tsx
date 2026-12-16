import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, CalendarDays, Check, Clock3, Instagram, Menu, Scissors, Sparkles, Star, X } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bella Donna Studio | Sua beleza, sua essência" },
      { name: "description", content: "Momentos de cuidado, beleza e autoestima em um só lugar. Conheça os serviços do Bella Donna Studio." },
      { property: "og:title", content: "Bella Donna Studio | Sua beleza, sua essência" },
      { property: "og:description", content: "Momentos de cuidado, beleza e autoestima em um só lugar." },
      { property: "og:type", content: "website" },
      { name: "theme-color", content: "#fff8f8" },
    ],
  }),
  component: Index,
});

const services = [
  { number: "01", name: "Cabelo", detail: "Cortes, escova e tratamentos para valorizar sua beleza natural.", image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1000&q=85", tags: ["Corte", "Escova", "Tratamento"] },
  { number: "02", name: "Unhas", detail: "Um cuidado especial em cada detalhe, com acabamento impecável.", image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=85", tags: ["Manicure", "Pedicure", "Esmaltação"] },
  { number: "03", name: "Maquiagem", detail: "Produções delicadas ou marcantes para seus momentos especiais.", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=85", tags: ["Social", "Eventos", "Automaquiagem"] },
  { number: "04", name: "Sobrancelhas", detail: "Design pensado para harmonizar e realçar a expressão do seu rosto.", image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1000&q=85", tags: ["Design", "Modelagem", "Henna"] },
];

const gallery = [
  "https://images.unsplash.com/photo-1521590832167-7bcbafa6381f?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=85",
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("Cabelo");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [notice, setNotice] = useState(false);

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const details = Array.from(new FormData(event.currentTarget).entries())
      .map(([key, value]) => `${key}: ${String(value)}`).join("\n");
    const message = `Olá, Bella Donna Studio! Gostaria de solicitar um horário.\n${details}`;
    window.open(`https://wa.me/5562994897943?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setNotice(true);
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#" aria-label="Bella Donna Studio, início">
          <span className="brand-mark">BD</span>
          <span className="brand-name">BELLA DONNA <small>STUDIO</small></span>
        </a>
        <button className="mobile-menu" aria-label="Abrir menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"}>
          <a href="#sobre" onClick={() => setMenuOpen(false)}>O studio</a>
          <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a>
          <a href="#galeria" onClick={() => setMenuOpen(false)}>Galeria</a>
          <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
        </nav>
        <button className="header-cta" onClick={() => { setBookingOpen(true); setNotice(false); }}>Agendar horário <ArrowRight size={15} /></button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-line" /> UM MOMENTO SÓ SEU</span>
            <h1>Sua beleza,<br /><em>sua essência.</em></h1>
            <p className="hero-description">Momentos de cuidado, beleza e autoestima em um só lugar. Descubra o prazer de se olhar com ainda mais carinho.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#servicos">Conheça nossos serviços <ArrowRight size={16} /></a>
              <button className="button button-outline" onClick={() => { setBookingOpen(true); setNotice(false); }}>Agendar horário <CalendarDays size={16} /></button>
            </div>
            <div className="hero-note"><span className="note-stars">✳</span><span>Beleza com delicadeza. Cuidado em cada detalhe.</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo-wrap"><img className="hero-photo" src="https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1300&q=90" alt="Retrato feminino em luz suave" /></div>
            <div className="hero-stamp"><span>BELEZA</span><b>é se sentir<br />bem consigo.</b><Sparkles size={18} /></div>
            <div className="hero-side-label">CUIDADO · AUTOESTIMA · BELEZA</div>
            <div className="hero-image-caption"><span>01 / 04</span><span>BEAUTY EXPERIENCE</span></div>
          </div>
          <a className="scroll-cue" href="#sobre"><ArrowDown size={15} /> ROLE PARA DESCOBRIR</a>
        </section>

        <section className="intro-section" id="sobre">
          <div className="intro-kicker">BEM-VINDA AO BELLA DONNA</div>
          <div className="intro-content">
            <h2>Mais do que beleza.<br /><em>Um jeito de cuidar de você.</em></h2>
            <div className="intro-text"><p>Acreditamos que toda mulher merece um tempo para si. Um espaço acolhedor, uma pausa na rotina e profissionais dedicados a fazer você se sentir ainda mais confiante.</p><a className="text-link" href="#servicos">Conheça nosso cuidado <ArrowRight size={16} /></a></div>
          </div>
          <div className="intro-bottom"><span>01 — NOSSA ESSÊNCIA</span><span>FEITO PARA VOCÊ, COM CARINHO</span></div>
        </section>

        <section className="services-section" id="servicos">
          <div className="section-heading">
            <div><span className="eyebrow"><span className="eyebrow-line" /> NOSSO UNIVERSO</span><h2>Seu momento<br /><em>de florescer.</em></h2></div>
            <p>Serviços pensados para revelar o que você tem de mais bonito. Escolha seu cuidado e deixe o resto com a gente.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => <article className="service-card" key={service.number}>
              <div className="service-image"><img src={service.image} alt={service.name} loading="lazy" /><span className="service-number">{service.number}</span><button aria-label={`Agendar ${service.name}`} className="service-arrow" onClick={() => { setSelectedService(service.name); setBookingOpen(true); setNotice(false); }}><ArrowRight size={19} /></button></div>
              <div className="service-info"><h3>{service.name}</h3><p>{service.detail}</p><div className="service-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
            </article>)}
          </div>
          <div className="services-foot"><span>MAIS CUIDADO. MAIS VOCÊ.</span><span>ESCOLHA SEU MOMENTO <ArrowDown size={14} /></span></div>
        </section>

        <section className="quote-section">
          <div className="quote-flower">✳</div>
          <span className="eyebrow">UM CONVITE PARA VOCÊ</span>
          <h2>“A beleza começa<br />quando você decide<br /><em>cuidar de si.”</em></h2>
          <p>Seu momento especial espera por você.</p>
          <button className="button button-light" onClick={() => { setBookingOpen(true); setNotice(false); }}>Quero meu momento <ArrowRight size={16} /></button>
        </section>

        <section className="gallery-section" id="galeria">
          <div className="gallery-heading"><div><span className="eyebrow"><span className="eyebrow-line" /> INSPIRAÇÃO</span><h2>Beleza em <em>cada detalhe.</em></h2></div><p>Um pouquinho do universo de beleza que inspira nosso trabalho.</p></div>
          <div className="gallery-grid">{gallery.map((image, i) => <div className={`gallery-item gallery-item-${i + 1}`} key={image}><img src={image} alt={`Inspiração de beleza ${i + 1}`} loading="lazy" /><span>BD / 0{i + 1}</span></div>)}</div>
          <div className="gallery-foot"><span>BEAUTY IS AN EXPERIENCE</span><span>FEITO COM AMOR E INTENÇÃO ✳</span></div>
        </section>

        <section className="contact-section" id="contato">
          <div className="contact-copy"><span className="eyebrow"><span className="eyebrow-line" /> VAMOS CONVERSAR?</span><h2>Seu próximo<br /><em>momento começa aqui.</em></h2><p>Estamos prontas para receber você. Entre em contato para conhecer nossos serviços e combinar sua visita.</p><button className="button button-dark" onClick={() => { setBookingOpen(true); setNotice(false); }}>Solicitar um horário <ArrowRight size={16} /></button></div>
          <div className="contact-card"><div className="contact-card-top"><span className="brand-mark">BD</span><span> BELLA DONNA STUDIO</span></div><div className="contact-detail"><span>ENDEREÇO</span><p>Informações de endereço<br />a serem adicionadas.</p></div><div className="contact-detail"><span>HORÁRIOS</span><p>Consulte nossa disponibilidade<br />ao solicitar seu horário.</p></div><div className="contact-detail"><span>REDES SOCIAIS</span><p><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={15} /> Instagram <ArrowRight size={13} /></a></p></div><div className="contact-card-bottom"><span>BELEZA, CUIDADO E ESSÊNCIA.</span><Sparkles size={17} /></div></div>
        </section>
      </main>

      <footer className="site-footer"><a className="brand" href="#"><span className="brand-mark">BD</span><span className="brand-name">BELLA DONNA <small>STUDIO</small></span></a><span>UM ESPAÇO PARA VOCÊ.</span><span>© {new Date().getFullYear()} BELLA DONNA STUDIO</span></footer>

      {bookingOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setBookingOpen(false); }}>
        <div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
          <button className="modal-close" aria-label="Fechar" onClick={() => setBookingOpen(false)}><X /></button>
          {!notice ? <><span className="eyebrow"><span className="eyebrow-line" /> SEU MOMENTO COMEÇA AQUI</span><h2 id="booking-title">Vamos encontrar<br /><em>seu horário?</em></h2><p className="modal-intro">Conte pra gente qual cuidado você procura. Nossa equipe poderá confirmar a disponibilidade com você.</p><form className="booking-form" onSubmit={submitBooking}>
            <label>Serviço<select name="Serviço" value={selectedService} onChange={(event) => setSelectedService(event.target.value)}>{services.map(service => <option key={service.name}>{service.name}</option>)}</select></label>
            <div className="form-row"><label>Seu nome<input name="Nome" required placeholder="Como podemos chamar você?" /></label><label>WhatsApp<input name="WhatsApp" required type="tel" placeholder="(00) 00000-0000" /></label></div>
            <div className="form-row"><label>Data desejada<input name="Data desejada" required type="date" min={new Date().toISOString().split("T")[0]} /></label><label>Período preferido<select name="Período preferido" defaultValue=""><option value="" disabled>Selecione</option><option>Manhã</option><option>Tarde</option><option>Qualquer horário</option></select></label></div>
            <button className="button button-dark form-submit" type="submit">Enviar solicitação <ArrowRight size={16} /></button>
            <small className="form-disclaimer"><Clock3 size={13} /> O horário só será confirmado após validação da equipe.</small>
          </form></> : <div className="booking-notice"><span className="notice-icon"><Check size={26} /></span><h2>Quase lá!</h2><p>Seu aplicativo de mensagens foi aberto com os dados preenchidos. Envie a mensagem para a equipe Bella Donna. A data e o horário serão confirmados diretamente pelo atendimento.</p><button className="button button-dark" onClick={() => setBookingOpen(false)}>Entendi <Check size={16} /></button></div>}
        </div>
      </div>}
      <a className="floating-book" href="#contato" aria-label="Ir para contato"><CalendarDays size={18} /><span>SEU MOMENTO</span></a>
    </div>
  );
}
