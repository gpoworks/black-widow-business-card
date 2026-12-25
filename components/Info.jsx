export default function Info(){
  return (
    <section className="info">
      <img src="https://i.ebayimg.com/00/s/MTYwMFgxMDY2/z/P2sAAOSwrdxmz~6K/$_57.JPG?set_id=8800005007" alt="black widow portrait" width="40px"/>
      <h1>Natasha Romanoff</h1>
      <h2>Frontend Developer</h2>
      <a href="https://google.com">blackwidow.website</a>
      <div className="socials">
        <a className="email" href="mailto:you@example.com">
            <i className="fa-solid fa-envelope" aria-hidden="true" />
            Email
        </a>
        <a className="linkedin" href="https://www.linkedin.com/company/marvel-entertainment">
          <i className="fa-brands fa-linkedin" aria-hidden="true" />
          LinkedIn
      </a>
      </div>
    </section>
  )
}

