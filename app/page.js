
const services = [
  {
    number: "01",
    title: "Home Preparation & Renovation",
    description: "We help you prepare your home to make a strong first impression.",
    items: [
      "Professional home staging",
      "Cosmetic repairs and improvements",
      "Trusted contractor network",
      "Junk removal and cleanouts",
      "Renovate-to-sell solutions"
    ]
  },
  {
    number: "02",
    title: "Professional Property Marketing",
    description: "Your home deserves more than a sign in the front yard.",
    items: [
      "Professional photography",
      "Aerial drone photography",
      "3D virtual tours",
      "Property video marketing",
      "Social media marketing",
      "Local and nationwide exposure"
    ]
  },
  {
    number: "03",
    title: "Home Selling Solutions",
    description: "Every homeowner has a different situation. We help you explore your options.",
    items: [
      "Personalized home valuations",
      "Strategic pricing",
      "Traditional home sales",
      "Cash offer options",
      "As-is property sales",
      "Inherited and tenant-occupied properties"
    ]
  },
  {
    number: "04",
    title: "Investment & Commercial Real Estate",
    description: "Real estate experience that goes beyond residential sales.",
    items: [
      "Apartment buildings",
      "Multifamily properties",
      "Commercial real estate",
      "Investment homes",
      "Investment property analysis"
    ]
  },
  {
    number: "05",
    title: "Home Buying & Relocation",
    description: "Helping you find the right property for your next chapter.",
    items: [
      "First-time homebuyers",
      "Move-up buyers",
      "Downsizing",
      "Relocation assistance",
      "Replacement property searches",
      "Trusted lender network"
    ]
  },
  {
    number: "06",
    title: "Local Expertise & Personal Service",
    description: "Local knowledge, personal attention and guidance throughout the process.",
    items: [
      "Tustin neighborhood expertise",
      "Orange County real estate",
      "Service throughout California",
      "Skilled negotiations",
      "Transaction coordination",
      "Regular seller updates"
    ]
  }
];

export default function Home() {
  return (
    <main className="website">
      <header className="header">
        <a href="/" className="brand">
          <img
            src="/mr-tustin-logo-original.png"
            alt="Mr. Tustin Real Estate"
          />
        </a>

        <nav>
          <a href="/">Home</a>
          <a href="#sell">Sell Your Home</a>
          <a href="#search">Search Homes</a>
          <a href="#multifamily">Invest</a>
          <a href="#about">About</a>
          <a href="#community">Explore Tustin</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#cash-offer" className="button red">
          Get a Cash Offer
        </a>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow light">
            YOUR LOCAL REAL ESTATE EXPERT
          </span>

          <h1>
            Your Home.<br />
            Your Equity.<br />
            Your Next Chapter.
          </h1>

          <p>
            Local expertise. Exceptional marketing.
            Personalized service.
          </p>

          <p className="hero-description">
            Helping homeowners in Tustin, Orange County
            and throughout California make confident
            real estate decisions.
          </p>

          <div className="actions">
            <a href="/home-valuation" className="button white">
              What's My Home Worth?
            </a>

            <a href="#cash-offer" className="button outline">
              Get a Cash Offer
            </a>
          </div>
        </div>
      </section>

      <section className="credentials">
        <div>
          <strong>Since 2013</strong>
          <span>Real Estate Experience</span>
        </div>
        <div>
          <strong>Local</strong>
          <span>Tustin Resident</span>
        </div>
        <div>
          <strong>Nationwide</strong>
          <span>Marketing Exposure</span>
        </div>
        <div>
          <strong>Residential & Commercial</strong>
          <span>Real Estate Experience</span>
        </div>
      </section>

      <section id="sell" className="section">
        <div className="section-heading">
          <span className="eyebrow">WHAT WE DO</span>
          <h2>More Than a Realtor.</h2>
          <h3>A Complete Real Estate Solution.</h3>
          <p>
            From preparing your home for sale to professional
            marketing, negotiations and closing, we help you
            every step of the way.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
  <img
    src={{
      "01": "/home-preparation.webp",
      "02": "/property-marketing.webp",
      "03": "/home-selling.webp",
      "04": "/investment-properties.webp",
      "05": "/home-buying.webp",
      "06": "/ChatGPT%20Image%20Nov%2015%2C%202026%2C%2012_21_04%20AM.png"
    }[service.number]}
    alt={service.title}
    style={{
      width: "100%",
      height: "220px",
      objectFit: "cover",
      borderRadius: "5px",
      marginBottom: "20px",
      display: "block"
    }}
  />
              <span className="service-number">
                {service.number}
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="about-grid">
          <div className="portrait">
            <img
              src="/Official%20Headshot%20Mauricio%20.png"
              alt="Mauricio Roque, Mr. Tustin Real Estate"
            />
          </div>

          <div className="about-content">
            <span className="eyebrow">
              THE PERSON BEHIND THE BRAND
            </span>

            <h2>Meet Mauricio Roque</h2>

            <h3>
              Husband. Father. Neighbor. Realtor. Investor.
            </h3>

            <p>
              I'm a husband, father of two, Tustin Meadows
              resident, Realtor and real estate investor.
            </p>

            <p>
              My wife, Princess, and I are raising our family
              right here in Tustin. We spend time at our neighborhood
              parks, and we enjoy being involved in our
              community.
            </p>

            <p>
              From volunteering at church and school to sponsoring and
              participating in neighborhood events, I enjoy connecting
              with our neighbors and giving back to the community.
            </p>

            <p>
              I moved to the United States from El Salvador
              in 1989. Before becoming a Realtor in 2013,
              I worked as a bankruptcy paralegal. In 2019,
              I began investing in real estate, expanding
              my experience into multifamily and apartment
              buildings across multiple states. I have also had the opportunity
              to speak at a national multifamily real estate conference,
              sharing my experience with other investors.
            </p>

            <blockquote>
              Tustin isn't just where I work.
              It's where my family calls home.
            </blockquote>

            <a href="#contact" className="button navy">
              Let's Get to Know Each Other
            </a>
          </div>
        </div>
        <div className="story-grid">
          <figure className="story-card family-photo">
            <img src="/mauricio-family.webp" alt="Mauricio with his family" loading="lazy" />
            <figcaption><strong>Family Comes First</strong><p>My wife, Princess, and our two children are the reason Tustin means so much to me.</p></figcaption>
          </figure>
          <figure className="story-card">
            <img src="/mauricio-conference.webp" alt="Mauricio speaking at a multifamily real estate conference" loading="lazy" />
            <figcaption><strong>Experience Beyond Residential Real Estate</strong><p>Sharing my real estate investment experience at a national multifamily conference.</p></figcaption>
          </figure>
        </div>
      </section>

      <section id="cash-offer" className="cash-section">
        <div>
          <span className="eyebrow light">
            MORE OPTIONS FOR HOMEOWNERS
          </span>
          <h2>Thinking About Selling As-Is?</h2>
          <p>
            Not every homeowner wants to make repairs,
            prepare their home for showings or go through
            a traditional sale.
          </p>
          <p>
            Explore your cash offer options and compare them
            with what your home could sell for on the open
            market. We'll help you understand the differences
            so you can make the right decision for your situation.
          </p>
          <a href="#contact" className="button red">
            Explore My Cash Offer Options
          </a>
        </div>
      </section>

      <section id="search" className="section">
        <div className="section-heading">
          <span className="eyebrow">FIND YOUR NEXT HOME</span>
          <h2>Real Estate Opportunities</h2>
          <p>
            Whether you're buying, selling or investing,
            we're here to help.
          </p>
        </div>

        <div className="opportunity-grid">
          <article className="opportunity-card">
            <span className="small-label">BUY</span>
            <h3>Find Your Next Home</h3>
            <p>
              Explore homes in Tustin, Orange County
              and throughout California.
            </p>
            <a href="#contact">Start your home search →</a>
          </article>

          <article className="opportunity-card">
            <span className="small-label">SELL</span>
            <h3>Discover Your Home's Value</h3>
            <p>
              Understand your home's potential market value
              and explore your selling options.
            </p>
            <a href="/home-valuation">Get a home valuation →</a>
          </article>

          <article id="multifamily" className="opportunity-card">
            <span className="small-label">INVEST</span>
            <h3>Build Your Real Estate Portfolio</h3>
            <p>
              Residential investment properties,
              multifamily and apartment building opportunities.
            </p>
            <a href="#contact">Discuss investment opportunities →</a>
          </article>
        </div>
      </section>

      <section id="community" className="community-section">
        <div className="community-content">
          <span className="eyebrow light">PEOPLE. HOMES. COMMUNITY.</span>
          <h2>More Than a Place to Live.</h2>
          <p>Tustin is where my family calls home. Being part of this community means more to me than selling real estate. I enjoy sponsoring and participating in neighborhood events, meeting our neighbors and giving back.</p>
          <p>From community garage sales and Fourth of July celebrations to ice cream socials, pancake breakfasts, volunteering and sharing monthly calendars of local events, there are so many ways to stay connected.</p>
          <div className="community-tags">
            <span>Community Garage Sales</span><span>Fourth of July</span><span>Ice Cream Socials</span><span>Pancake Breakfasts</span><span>Volunteering</span><span>Local Events</span>
          </div>
        </div>
        <div className="community-gallery">
          {[
            ["/community-fourth-of-july.jpeg", "Fourth of July Celebrations"],
            ["/community-parade.jpeg", "Neighborhood Parade"],
            ["/community-garage-sale.webp", "Community Garage Sales"],
            ["/community-volunteering.jpeg", "Giving Back to Our Community"]
          ].map(([src, caption]) => (
            <figure key={src}>
              <img src={src} alt={caption} loading="lazy" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">OUR COMMITMENT</span>
          <h2>Your Goals. Your Equity.</h2>
          <p>
            Real estate is personal. Every home, every family
            and every situation is different. Our goal is to
            provide the information, resources and guidance
            you need to make confident decisions.
          </p>
        </div>

        <div className="commitment-grid">
          <div>
            <h3>Personal Attention</h3>
            <p>A strategy built around your individual goals.</p>
          </div>
          <div>
            <h3>Clear Communication</h3>
            <p>Keeping you informed throughout the process.</p>
          </div>
          <div>
            <h3>Protecting Your Equity</h3>
            <p>Helping you make informed real estate decisions.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <span className="eyebrow light">LET'S CONNECT</span>
        <h2>Let's Talk About Your Next Move.</h2>
        <p>
          Whether you're ready to sell or simply exploring
          your options, we're here to help.
        </p>

        <div className="actions centered">
          <a href="tel:7146503690" className="button white">
            Call 714-650-3690
          </a>
          <a
            href="mailto:mauricioroque.realtor@gmail.com"
            className="button outline"
          >
            Send an Email
          </a>
        </div>
      </section>

      <footer>
        <div className="footer-grid">
          <div>
            <img
              className="footer-logo"
              src="/mr-tustin-logo-white-on-transparent.png"
              alt="Mr. Tustin Real Estate"
            />
            <p>People. Homes. Community.</p>
          </div>

          <div>
            <h4>Real Estate Services</h4>
            <a href="#sell">Sell Your Home</a>
            <a href="/home-valuation">Home Valuation</a>
            <a href="#cash-offer">Cash Offers</a>
            <a href="#multifamily">Investment Properties</a>
          </div>

          <div>
            <h4>Get to Know Us</h4>
            <a href="#about">Meet Mauricio</a>
            <a href="#community">Explore Tustin</a>
            <a href="#contact">Contact</a>
          </div>

          <div>
            <h4>Mauricio Roque</h4>
            <p>Realtor® | Real Brokerage</p>
            <p>DRE #01938342</p>
            <a href="tel:7146503690">714-650-3690</a>
            <a href="mailto:mauricioroque.realtor@gmail.com">
              Email Mauricio
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Mr. Tustin Real Estate.
          All rights reserved. Equal Housing Opportunity.
        </div>
      </footer>

      <style>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        .website {
          --navy: #142c49;
          --red: #ed1c24;
          --gray: #f2f5f8;
          --muted: #536477;
          font-family: Arial, Helvetica, sans-serif;
          color: var(--navy);
          background: white;
          line-height: 1.65;
        }

        .website a {
          text-decoration: none;
        }

        .website section {
          scroll-margin-top: 110px;
        }

        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 18px 4%;
          background: white;
          border-bottom: 1px solid #e5e9ee;
          position: sticky;
          top: 0;
          z-index: 20;
        }

        .brand img {
          display: block;
          width: 180px;
          height: auto;
        }

        nav {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        nav a {
          color: var(--navy);
          font-size: 15px;
          font-weight: 600;
          white-space: nowrap;
        }

        nav a:hover {
          color: var(--red);
        }

        .button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 15px 24px;
          border-radius: 5px;
          font-weight: 700;
          font-size: 14px;
          text-align: center;
          transition: transform .2s, opacity .2s;
        }

        .button:hover {
          transform: translateY(-2px);
          opacity: .9;
        }

        .red {
          background: var(--red);
          color: white;
        }

        .navy {
          background: var(--navy);
          color: white;
        }

        .white {
          background: white;
          color: var(--navy);
        }

        .outline {
          border: 1px solid white;
          color: white;
          background: transparent;
        }

        .hero {
          min-height: 680px;
          display: flex;
          align-items: center;
          padding: 100px 8%;
          color: white;
          background:
            linear-gradient(
              90deg,
              rgba(12, 29, 49, .92),
              rgba(12, 29, 49, .35)
            ),
            url('/ChatGPT%20Image%20Nov%2015%2C%202026%2C%2012_21_04%20AM.png')
            center / cover no-repeat;
        }

        .hero-content {
          max-width: 800px;
        }

        .eyebrow {
          display: inline-block;
          color: var(--red);
          font-size: 14px;
          letter-spacing: 3px;
          font-weight: 800;
          margin-bottom: 16px;
        }

        .light {
          color: #e1e8f1;
        }

        .hero h1 {
          font-size: clamp(46px, 6vw, 84px);
          line-height: 1.06;
          letter-spacing: -2px;
          margin: 12px 0 24px;
          font-weight: 800;
        }

        .hero p {
          font-size: 22px;
          max-width: 650px;
          margin: 0 0 15px;
        }

        .hero .hero-description {
          font-size: 17px;
          color: #e1e8f1;
          max-width: 550px;
        }

        .actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 32px;
        }

        .credentials {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          background: var(--gray);
          padding: 35px 5%;
          text-align: center;
        }

        .credentials > div {
          padding: 10px 20px;
          border-right: 1px solid #d5dce4;
        }

        .credentials > div:last-child {
          border-right: none;
        }

        .credentials strong {
          display: block;
          font-size: 22px;
          line-height: 1.3;
        }

        .credentials span {
          display: block;
          font-size: 13px;
          color: var(--muted);
          margin-top: 6px;
        }

        .section {
          max-width: 1450px;
          margin: auto;
          padding: 90px 6%;
        }

        .section-heading {
          max-width: 800px;
          margin: 0 auto 45px;
          text-align: center;
        }

        .website h2 {
          font-size: clamp(32px, 4vw, 48px);
          line-height: 1.18;
          letter-spacing: -1.4px;
          margin: 0 0 18px;
        }

        .section-heading h3 {
          font-size: 25px;
          font-weight: 400;
          margin: 0 0 18px;
        }

        .section-heading p {
          color: var(--muted);
          font-size: 17px;
        }

        .service-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .service-card {
          border: 1px solid #e0e5eb;
          border-top: 4px solid var(--navy);
          padding: 30px;
          border-radius: 6px;
          box-shadow: 0 8px 25px rgba(20,44,73,.05);
          transition: transform .2s, box-shadow .2s;
        }

        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 35px rgba(20,44,73,.12);
          border-top-color: var(--red);
        }

        .service-number {
          color: var(--red);
          font-size: 26px;
          font-weight: 800;
        }

        .service-card h3 {
          font-size: 22px;
          line-height: 1.3;
          margin: 14px 0;
        }

        .service-card p {
          color: var(--muted);
          font-size: 15px;
        }

        .service-card ul {
          list-style: none;
          padding: 0;
          margin-top: 22px;
        }

        .service-card li {
          padding: 7px 0 7px 22px;
          position: relative;
          font-size: 14px;
          border-bottom: 1px solid #eef1f4;
        }

        .service-card li:before {
          content: "✓";
          color: var(--red);
          font-weight: bold;
          position: absolute;
          left: 0;
        }

        .about-section {
          background: var(--gray);
          padding: 85px 7%;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 65px;
          align-items: center;
          max-width: 1250px;
          margin: auto;
        }

        .portrait {
          background: #e3e9f0;
          border-radius: 8px;
          overflow: hidden;
        }

        .portrait img {
          display: block;
          width: 100%;
          height: auto;
        }

        .about-content h3 {
          font-size: 19px;
          line-height: 1.5;
          margin-bottom: 24px;
        }

        .about-content p {
          color: var(--muted);
          font-size: 16px;
        }

        blockquote {
          border-left: 4px solid var(--red);
          padding-left: 20px;
          margin: 30px 0;
          font-size: 23px;
          font-weight: 700;
          line-height: 1.5;
        }

        .cash-section {
          background: var(--navy);
          color: white;
          padding: 80px 8%;
        }

        .cash-section > div {
          max-width: 850px;
          margin: auto;
          text-align: center;
        }

        .cash-section p {
          color: #dbe4ee;
          font-size: 17px;
        }

        .cash-section .button {
          margin-top: 20px;
        }

        .opportunity-grid,
        .commitment-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .opportunity-card {
          background: var(--gray);
          padding: 35px;
          border-radius: 7px;
        }

        .small-label {
          color: var(--red);
          font-size: 14px;
          letter-spacing: 3px;
          font-weight: 800;
        }

        .opportunity-card h3 {
          font-size: 24px;
          line-height: 1.3;
        }

        .opportunity-card p,
        .commitment-grid p {
          color: var(--muted);
        }

        .opportunity-card a {
          color: var(--navy);
          font-weight: 700;
          font-size: 14px;
        }

        .community-section {
          padding: 100px 8%;
          color: white;
          background:
            linear-gradient(
              90deg,
              rgba(12,29,49,.88),
              rgba(12,29,49,.55)
            ),
            url('/ChatGPT%20Image%20Nov%2015%2C%202026%2C%2012_21_04%20AM.png')
            center / cover no-repeat;
        }

        .community-content {
          max-width: 700px;
        }

        .community-content p {
          font-size: 18px;
        }

        .community-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 25px;
        }

        .community-tags span {
          border: 1px solid #ffffff80;
          padding: 9px 16px;
          border-radius: 4px;
          font-size: 14px;
        }

        .commitment-grid {
          text-align: center;
        }

        .commitment-grid > div {
          border-top: 3px solid var(--red);
          padding: 22px;
          background: var(--gray);
          border-radius: 4px;
        }

        .contact-section {
          background: var(--navy);
          padding: 85px 6%;
          color: white;
          text-align: center;
        }

        .contact-section p {
          color: #dbe4ee;
          font-size: 18px;
        }

        .centered {
          justify-content: center;
        }

        footer {
          background: #0c1e33;
          color: white;
          padding: 55px 6% 25px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr 1fr 1.2fr;
          gap: 35px;
          max-width: 1400px;
          margin: auto;
        }

        .footer-logo {
          width: 200px;
          max-width: 100%;
        }

        footer h4 {
          margin: 0 0 18px;
          font-size: 16px;
        }

        footer p,
        footer a {
          color: #bfcbd8;
          font-size: 13px;
        }

        footer a {
          display: block;
          margin: 8px 0;
        }

        footer a:hover {
          color: white;
        }

        .footer-bottom {
          border-top: 1px solid #34465b;
          margin-top: 35px;
          padding-top: 25px;
          text-align: center;
          color: #a9b8c9;
          font-size: 12px;
        }

        @media (max-width: 1150px) {
          .header {
            flex-wrap: wrap;
          }

          nav {
            order: 3;
            width: 100%;
            gap: 18px;
          }

          .service-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .header {
            position: relative;
            padding: 14px 5%;
            gap: 12px;
          }

          .brand img {
            width: 140px;
          }

          .header .button {
            font-size: 12px;
            padding: 12px;
          }

          nav {
            gap: 10px 16px;
          }

          nav a {
            font-size: 12px;
          }

          .hero {
            min-height: 570px;
            padding: 65px 6%;
          }

          .hero h1 {
            font-size: 47px;
          }

          .hero p {
            font-size: 19px;
          }

          .credentials {
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
            padding: 25px 4%;
          }

          .credentials > div {
            border: none;
            padding: 10px;
          }

          .credentials strong {
            font-size: 19px;
          }

          .section {
            padding: 60px 5%;
          }

          .service-grid,
          .about-grid,
          .opportunity-grid,
          .commitment-grid {
            grid-template-columns: 1fr;
          }

          .about-grid {
            gap: 30px;
          }

          .about-section {
            padding: 55px 6%;
          }

          .portrait {
            max-width: 400px;
            margin: auto;
          }

          .service-card {
            padding: 25px;
          }

          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 25px;
          }

          .footer-logo {
            width: 150px;
          }

          .actions .button {
            width: 100%;
          }
        }

        .story-grid, .community-gallery {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px;
          max-width: 1250px;
          margin: 45px auto 0;
        }
        .story-card, .community-gallery figure {
          margin: 0;
          overflow: hidden;
          border-radius: 8px;
          background: white;
          color: var(--navy);
          box-shadow: 0 8px 25px rgba(20,44,73,.09);
        }
        .story-card img, .community-gallery img {
          display: block;
          width: 100%;
          height: 340px;
          object-fit: cover;
        }
        .story-card.family-photo img {
          object-fit: contain;
          background: #e3e9f0;
        }
        .story-card figcaption, .community-gallery figcaption {
          padding: 20px;
          font-size: 17px;
          font-weight: 700;
        }
        .story-card figcaption p {
          font-size: 15px;
          font-weight: 400;
          color: var(--muted);
          margin: 8px 0 0;
        }
        .community-content { max-width: 850px; margin: auto; text-align: center; }
        .community-tags { justify-content: center; }
        .community-gallery img { height: 280px; }
        .community-gallery figure:last-child img { object-fit: contain; background: #e3e9f0; }
        @media (max-width: 700px) {
          .story-grid, .community-gallery { grid-template-columns: 1fr; }
          .story-card img { height: 300px; }
          .community-gallery img { height: 250px; }
        }
        /* Typography and readability improvements */

.website {
  font-size: 20px;
  --muted: #34465b;
}

.website nav {
  gap: 22px;
}

.website nav a {
  font-size: 18px;
  font-weight: 700;
}

.website .button {
  font-size: 20px;
  padding: 17px 26px;
  font-weight: 700;
}

.website .credentials span {
  font-size: 18px;
  font-weight: 600;
}

.website .eyebrow,
.website .small-label {
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 2px;
}

.website .hero .hero-description,
.website .section-heading p,
.website .service-card p,
.website .about-content p,
.website .cash-section p,
.website .opportunity-card p,
.website .commitment-grid p,
.website .community-content p {
  font-size: 20px;
  line-height: 1.7;
}

.website .service-card li {
  font-size: 18px;
}

.website .opportunity-card a,
.website .community-tags span {
  font-size: 18px;
}

.website .contact-section p {
  font-size: 22px;
}

.website footer h4 {
  font-size: 20px;
}

.website footer p,
.website footer a {
  font-size: 18px;
  color: #e1e8f1;
  overflow-wrap: anywhere;
}

.website .footer-bottom {
  font-size: 15px;
}

@media (max-width: 1400px) {
  .website .header {
    flex-wrap: wrap;
  }

  .website nav {
    order: 3;
    width: 100%;
  }
}

@media (max-width: 700px) {
  .website nav {
    gap: 12px 16px;
  }

  .website nav a {
    font-size: 16px;
  }

  .website .header .button {
    font-size: 15px;
    padding: 12px;
  }

  .website .button {
    font-size: 18px;
  }

  .website .credentials span {
    font-size: 16px;
  }

  .website .footer-grid {
    grid-template-columns: 1fr;
  }
}
/* Buy, Sell and Invest redesign */

.website #search {
  max-width: none;
  background: #f8f3eb;
  padding: 85px 6%;
}

.website #search .eyebrow {
  font-size: 20px;
  color: #8b4935;
  letter-spacing: 2px;
}

.website #search .section-heading h2 {
  font-size: clamp(36px, 4vw, 54px);
}

.website .opportunity-grid {
  max-width: 1400px;
  margin: auto;
  gap: 28px;
}

.website .opportunity-card {
  --accent: #245d78;
  --surface: #eaf4fa;
  background: var(--surface);
  padding: 0 28px 30px;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 12px 30px rgba(20,44,73,.12);
  display: flex;
  flex-direction: column;
  transition: transform .25s;
}

.website .opportunity-card:hover {
  transform: translateY(-6px);
}

.website .opportunity-card:nth-child(2) {
  --accent: #994b32;
  --surface: #faeee4;
}

.website .opportunity-card:nth-child(3) {
  --accent: #35634c;
  --surface: #e9f1e7;
}

.website .opportunity-card::before {
  content: "";
  display: block;
  height: 260px;
  margin: 0 -28px 25px;
  background-position: center;
  background-size: cover;
}

.website .opportunity-card:nth-child(1)::before {
  background-image: url('/home-buying.webp');
}

.website .opportunity-card:nth-child(2)::before {
  background-image: url('/home-selling.webp');
}

.website .opportunity-card:nth-child(3)::before {
  background-image: url('/investment-properties.webp');
}

.website .opportunity-card .small-label {
  color: var(--accent);
  font-size: 24px;
  font-weight: 800;
  letter-spacing: 2px;
}

.website .opportunity-card h3 {
  font-size: 30px;
  line-height: 1.2;
  margin: 14px 0;
}

.website .opportunity-card p {
  font-size: 20px;
  color: #34434b;
  line-height: 1.6;
  flex-grow: 1;
}

.website .opportunity-card a {
  display: block;
  background: var(--accent);
  color: white;
  padding: 16px 20px;
  border-radius: 9px;
  font-size: 18px;
  text-align: center;
  margin-top: 20px;
}

@media (max-width: 950px) {
  .website .opportunity-grid {
    grid-template-columns: 1fr;
    max-width: 600px;
  }
}

@media (max-width: 700px) {
  .website #search {
    padding: 55px 5%;
  }

  .website .opportunity-card::before {
    height: 230px;
  }
}
      `}</style>
    </main>
  );
}
