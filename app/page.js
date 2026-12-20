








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
            src="/mr-tustin-logo-white-on-transparent.png"
            alt="Mr. Tustin Real Estate"
          />
        </a>

        <nav>
          <a href="/">Home</a>
          <a href="#sell">Sell Your Home</a>
         <a href="/featured-properties">Featured Properties</a>
          <a href="#multifamily">Invest</a>
          <a href="#about">About</a>
          <a href="#community">Explore Tustin</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="/home-valuation" className="button red">
          What’s My Home Worth?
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

            <a href="/search-homes" className="button outline">
              Search Homes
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
              and throughout California. Contact me for current listings while our online MLS search is being prepared.
            </p>
            <a href="#contact">Ask about available homes →</a>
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
  {["01", "02"].includes(service.number) && (
                <img className="service-photo" src={service.number === "01" ? "/home-preparation.webp" : "/property-marketing.webp"} alt={service.title} loading="lazy" />
              )}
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
                      <section id="reviews" style={{
        background: "#f5f1e9",
        padding: "80px 6%",
        color: "#142c49",
        textAlign: "center"
      }}>
        <span className="eyebrow">CLIENT TESTIMONIALS</span>

        <h2 style={{
          fontFamily: "Georgia, serif",
          fontSize: "clamp(36px, 5vw, 56px)",
          margin: "20px 0"
        }}>
          Real Clients. Real Experiences.
        </h2>

        <p style={{ fontSize: "20px", marginBottom: "40px" }}>
          What my clients say about working with me.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          gap: "24px",
          maxWidth: "1200px",
          margin: "0 auto"
        }}>
          {[
            {
              name: "Angie Hernandez",
              excerpt: "He helped us list our home and was able to sell well above asking price in less than 3 days.",
              review: "Mauricio helped us purchase our first home. The scariest, yet most exciting feeling ever. But thanks to the help and guidance from Mauricio and his amazing team, it was a smooth experience. We were so happy with how well his team worked with us the for the purchase of our first home ever, that we decided to work with him again. He helped us list our home and was able to sell well above asking price in less than 3 days. He then helped us with the purchase of our second home, which was also a smooth process. We are so grateful for the time and patience Mauricio and his team had to help us find the new home we needed."
            },
            {
              name: "Alex Cua",
              excerpt: "By the time I actually met him in person, he felt more like family than a stranger.",
              review: "I could not recommend Mr. Tustin Real Estate more. He helped me and my wife achieve our goal of becoming home owners. I started watching his social media stories before I even met him. His stories were so insightful and entertaining, especially as someone who was preparing to buy a home. By the time I actually met him in person, he felt more like family than a stranger. He has so much knowledge and experience in real estate and it really shows in his explanations and actions. I really believe he made our home buying experience an easy one. You can be sure that we’ll be reaching out to Mr. Tustin Real Estate if we ever look to buy again."
            },
            {
              name: "Micah Hillis",
              excerpt: "He isn't a good agent, he is a great agent!",
              review: "Mauricio helped my wife and I find our first home. I've recommended him to all of our friends. He isn't a good agent, he is a great agent! Seriously, don't mess around with part time agents or friends of friends. You're wasting time. We found a home we didn't think we could find. He did so much behind the scenes work. He is strategic and negotiated an amazing closing. He is very gifted and professional, but not in a cold way. He is warm and friendly and helped us manage some of the emotional roller coaster that home buying can be. Can't say enough about the experience with Mr. Tustin. Thank you. This home will be in our family forever and that would not have happened without you."
            },
            {
              name: "Dennis Nolasco",
              excerpt: "He is passionate about helping people find the house that’s best for them.",
              review: "Mauricio was very patient, kind, extremely knowledgeable about houses, neighborhoods, and really took it upon himself to learn what we wanted, needed, and could afford. He is passionate about helping people find the house that’s best for them. I am glad to say he is now my friend after we have concluded the business part of things. I highly recommend him for anyone!"
            }
          ].map((review) => (
            <article key={review.name} style={{
              background: "#ffffff",
              padding: "35px",
              textAlign: "left",
              border: "1px solid #e3ded5",
              boxShadow: "0 8px 25px rgba(0,0,0,0.04)"
            }}>
              <div style={{
                color: "#b38b40",
                fontSize: "25px",
                letterSpacing: "4px"
              }} aria-label="5 out of 5 stars">
                ★★★★★
              </div>

              <p style={{
                fontFamily: "Georgia, serif",
                fontSize: "24px",
                lineHeight: "1.5",
                margin: "24px 0"
              }}>
                “{review.excerpt}”
              </p>

              <strong style={{ fontSize: "19px" }}>
                {review.name}
              </strong>

              <p style={{
                fontSize: "15px",
                color: "#555555",
                margin: "6px 0 20px"
              }}>
                Google Review
              </p>

              <details>
                <summary style={{
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "16px"
                }}>
                  Read full review
                </summary>
                <p style={{
                  fontSize: "17px",
                  lineHeight: "1.8",
                  marginTop: "18px"
                }}>
                  {review.review}
                </p>
              </details>
            </article>
          ))}
        </div>

        <a
          href="https://maps.app.goo.gl/UTnog8ktc3YWRscs8"
          target="_blank"
          rel="noopener noreferrer"
          className="button navy"
          style={{
            display: "inline-block",
            marginTop: "40px"
          }}
        >
          Read All Google Reviews
        </a>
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
          <div className="cash-benefits">
            <span>Fixer-uppers and as-is homes</span><span>Rental and investment properties</span><span>Inherited homes</span><span>Skip public showings and open houses</span><span>No need to renovate before selling</span><span>Privacy and flexible closing options</span>
          </div>
          <a href="#contact" className="button outline">
            Explore My Cash Offer Options
          </a>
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

*{box-sizing:border-box} html{scroll-behavior:smooth} body{margin:0}
.website{--ink:#181818;--ivory:#f6f2eb;--red:#c91b25;--navy:#142c49;--muted:#454545;background:white;color:var(--ink);font:18px/1.7 Arial,Helvetica,sans-serif}
.website a{text-decoration:none;color:inherit}.website a:focus-visible{outline:3px solid #c88a48;outline-offset:5px}.website section,.website article{scroll-margin-top:110px}.website h1,.website h2,.website h3,.credentials strong{font-family:Georgia,'Times New Roman',serif;font-weight:400;line-height:1.13;letter-spacing:-.025em}.website h2{font-size:clamp(38px,4.5vw,68px);margin:0 0 22px}.website h3{font-size:30px;margin:12px 0}.website p{margin:0 0 18px}.website img{display:block;max-width:100%}
.header{background:#181818;color:white;display:flex;align-items:center;justify-content:space-between;gap:22px;padding:22px 4%;position:sticky;top:0;z-index:20}.brand img{width:180px}.header nav{display:flex;justify-content:center;gap:22px;flex-wrap:wrap}.header nav a{font-size:16px;font-weight:600;white-space:nowrap}.header nav a:hover{color:#efb5ad}.button{display:inline-flex;align-items:center;justify-content:center;padding:16px 25px;font-size:17px;font-weight:700;line-height:1.35;text-align:center;border:1px solid transparent;transition:background .2s,transform .2s}.website .red{background:var(--red);color:white}.website .white{background:var(--ivory);color:#181818}.website .navy{background:#181818;color:white}.website .outline{border-color:white;color:white;background:transparent}.button:hover{transform:translateY(-2px)}.actions{display:flex;gap:15px;flex-wrap:wrap;margin-top:30px}.centered{justify-content:center}
.hero{min-height:clamp(650px,83vh,950px);display:flex;align-items:center;padding:95px 8%;color:white;background:linear-gradient(90deg,rgba(0,0,0,.76),rgba(0,0,0,.13)),url('/ChatGPT%20Image%20Nov%2015%2C%202026%2C%2012_21_04%20AM.png') center/cover no-repeat}.hero-content{max-width:850px}.hero h1{font-size:clamp(58px,7.2vw,108px);margin:18px 0 26px}.hero p{font-size:24px;max-width:670px}.hero .hero-description{font-size:19px;max-width:600px;color:#f3eee7}.eyebrow,.small-label{display:inline-block;font-size:15px;letter-spacing:2.5px;font-weight:700;color:#9b302c;margin-bottom:16px}.light{color:#f2e5d6}
.credentials{display:grid;grid-template-columns:repeat(4,1fr);padding:44px 5%;background:var(--ivory);text-align:center}.credentials>div{padding:12px 20px;border-right:1px solid #d6cec3}.credentials>div:last-child{border:0}.credentials strong{display:block;font-size:clamp(24px,2.5vw,36px)}.credentials span{display:block;font-size:16px;margin-top:9px;color:var(--muted)}
.section{padding:95px 6%;max-width:1600px;margin:auto}.section-heading{max-width:850px;margin:0 auto 48px;text-align:center}.section-heading p{font-size:20px;color:var(--muted)}.section-heading h3{font-size:30px}
#search{max-width:none;background:#f8f3eb}.opportunity-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;max-width:1500px;margin:auto}.opportunity-card{--accent:#142c49;--surface:#f5f1e9;background:var(--surface);padding:0 28px 30px;border-radius:18px;overflow:hidden;box-shadow:0 12px 30px #142c491a;display:flex;flex-direction:column;transition:transform .25s}.opportunity-card:hover{transform:translateY(-5px)}.opportunity-card:nth-child(2){--accent:#142c49;--surface:#f5f1e9}.opportunity-card:nth-child(3){--accent:#142c49;--surface:#f5f1e9}.opportunity-card:before{content:'';height:clamp(260px,25vw,390px);margin:0 -28px 25px;background-position:center;background-size:cover}.opportunity-card:nth-child(1):before{background-image:url('/home-buying.webp')}.opportunity-card:nth-child(2):before{background-image:url('/home-selling.webp')}.opportunity-card:nth-child(3):before{background-image:url('/investment-properties.webp')}.opportunity-card .small-label{color:var(--accent);font-size:23px}.opportunity-card p{flex-grow:1;color:#34434b}.website .opportunity-card a{background:var(--accent);color:white;padding:16px;text-align:center;border-radius:8px;font-weight:700;margin-top:12px}
.service-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:36px}.service-card{padding:32px;background:var(--ivory);border-top:1px solid #b7aa9b}.service-card:nth-child(n+3){background:white;border-top:1px solid #cfc5b7}.service-photo{width:100%;height:clamp(250px,28vw,430px);object-fit:cover;margin-bottom:24px}.service-number{color:#9b302c;font-size:18px;font-weight:700;letter-spacing:2px}.service-card p{color:var(--muted)}.service-card ul{padding-left:20px;margin:15px 0 0}.service-card li{padding:4px 0;font-size:17px}
.about-section{background:#181818;color:white;padding:95px 7%}.about-grid{display:grid;grid-template-columns:1fr 1.2fr;gap:65px;align-items:center;max-width:1450px;margin:auto}.portrait img{width:100%;height:auto}.about-content .eyebrow{color:#e8c8ad}.about-content p{color:#eee9e2}.about-content h3{font-size:26px;color:#e8c8ad}.about-content .navy{background:var(--ivory);color:#181818}blockquote{font:italic 30px/1.4 Georgia,serif;border-left:2px solid #d6aa82;margin:30px 0;padding-left:22px}.story-grid,.community-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px;max-width:1450px;margin:55px auto 0}.story-card,.community-gallery figure{margin:0;background:var(--ivory);color:#181818;overflow:hidden}.story-card img,.community-gallery img{width:100%;height:clamp(290px,34vw,490px);object-fit:cover}.story-card.family-photo img,.community-gallery figure:last-child img{object-fit:contain;background:#e6ded2}.story-card figcaption,.community-gallery figcaption{padding:24px;font-size:18px}.story-card figcaption strong{font:26px/1.2 Georgia,serif}.story-card figcaption p{margin:12px 0 0;color:var(--muted)}
.community-section{padding:95px 7%;background:var(--ivory);color:#181818}.community-content{max-width:900px;margin:auto;text-align:center}.community-content .light{color:#9b302c}.community-tags{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:25px}.community-tags span{border:1px solid #c6b9a9;padding:8px 15px;font-size:16px}.community-gallery figure{background:white}.cash-section{padding:85px 7%;background:#242424;color:white}.cash-section>div{max-width:1000px;margin:auto;text-align:center}.cash-section p{color:#eee9e2}.cash-benefits{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;text-align:left;margin:30px auto}.cash-benefits span{border-bottom:1px solid #777;padding:10px}.cash-section .button{margin-top:15px}.commitment-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:30px;text-align:center}.commitment-grid>div{border-top:1px solid #b7aa9b;padding:25px 10px}.contact-section{background:var(--ivory);padding:85px 6%;text-align:center}.contact-section .light{color:#9b302c}.contact-section .white{background:#181818;color:white}.contact-section .outline{color:#181818;border-color:#181818}.contact-section p{font-size:22px}
footer{background:#181818;color:white;padding:60px 6% 25px}.footer-grid{display:grid;grid-template-columns:1.2fr 1fr 1fr 1.2fr;gap:35px;max-width:1450px;margin:auto}.footer-logo{width:200px}footer h4{font-size:19px;margin:0 0 18px}footer p,footer a{font-size:16px;color:#eee9e2;overflow-wrap:anywhere}footer a{display:block;margin:8px 0}.footer-bottom{border-top:1px solid #555;margin-top:35px;padding-top:25px;text-align:center;font-size:14px;color:#ddd}
@media(max-width:1250px){.header{flex-wrap:wrap}.header nav{order:3;width:100%}.website section,.website article{scroll-margin-top:170px}}@media(max-width:950px){.opportunity-grid{grid-template-columns:1fr;max-width:650px}.about-grid{grid-template-columns:1fr;gap:35px}.portrait{max-width:600px;margin:auto}.footer-grid{grid-template-columns:repeat(2,1fr)}}@media(max-width:700px){.header{position:relative;padding:18px 5%;gap:12px}.brand img{width:135px}.header .button{font-size:14px;padding:12px}.header nav{gap:10px 16px}.header nav a{font-size:15px}.hero{min-height:650px;padding:65px 6%;background-position:60% center}.hero h1{font-size:clamp(46px,10vw,68px)}.hero p{font-size:20px}.actions .button{width:100%}.credentials{grid-template-columns:repeat(2,1fr);padding:25px 3%;gap:15px}.credentials>div{border:0;padding:10px}.section,.about-section,.community-section,.cash-section,.contact-section{padding:60px 5%}.service-grid,.story-grid,.community-gallery,.commitment-grid,.cash-benefits,.footer-grid{grid-template-columns:1fr}.service-card{padding:24px}.story-card img,.community-gallery img{height:300px}.website section,.website article{scroll-margin-top:15px}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.website *{transition:none!important}}
      `}</style>
    </main>
  );
}



