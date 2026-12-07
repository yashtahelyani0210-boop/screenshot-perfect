import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowDown, Coffee, Heart, Users, Star, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CafeLayout, InfoStrip, ReservationCTA } from "@/components/cafe-layout";
import { photos, pageHead, instagram, maps } from "@/lib/cafe";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Every Cup Has a Story",
      "Good chai, great conversations and beautiful moments at Chai & Co. on Station Road, Durg. Explore our menu and request a table.",
    ),
  component: Home,
});
function Home() {
  return (
    <CafeLayout>
      <section className="hero">
        <img
          className="hero-photo"
          src={photos.chai}
          alt="Two cups of chai on a wooden table at Chai & Co., Durg"
          fetchPriority="high"
        />
        <div className="hero-content">
          <div className="eyebrow">Your little corner of Durg</div>
          <h1>
            Every Cup
            <br />
            Has a <em>Story.</em>
          </h1>
          <p className="hero-sub">
            Good Chai. Great Conversations.
            <br />
            Beautiful Moments.
          </p>
          <div className="button-row">
            <Button asChild variant="heroPrimary">
              <Link to="/menu">
                Explore Our Menu <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="hero">
              <Link to="/reservations">
                Reserve a Table <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="hero-bottom">
          <a href={maps} target="_blank" rel="noreferrer" className="hero-rating">
            <Star size={15} fill="currentColor" /> 4.2 on Google <span>·</span> 11 reviews
          </a>
          <span>
            A LITTLE CHAI. A LOT OF CONNECTION. <ArrowDown className="inline ml-4" size={13} />
          </span>
        </div>
      </section>
      <InfoStrip />
      <section className="section intro-grid">
        <div>
          <span className="section-label">Welcome to Chai & Co.</span>
          <h2>
            Not just a café.
            <br />A feeling of belonging.
          </h2>
          <p>
            Some moments need nothing more than a good cup of chai and someone to share it with.
            That’s the spirit of Chai & Co.
          </p>
          <p>
            Tucked into Station Road in Durg, our café is a welcoming spot to take a breather, catch
            up with friends, and let the conversation flow.
          </p>
          <Link className="text-link" to="/about">
            A little more about us <ArrowUpRight size={15} />
          </Link>
        </div>
        <img
          src={photos.interior}
          alt="Warm pendant lights and the Chai & Co. counter"
          className="intro-image"
          loading="lazy"
        />
      </section>
      <section className="soft-band">
        <div className="section">
          <div className="section-heading">
            <div>
              <span className="section-label">Sip. Savour. Repeat.</span>
              <h2>A little taste of Chai & Co.</h2>
            </div>
            <Link to="/menu" className="text-link">
              View our menu <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="menu-preview">
            {[
              {
                image: photos.chai,
                title: "Chai & conversations",
                text: "A familiar cup. A moment to make your own.",
              },
              {
                image: photos.pizza,
                title: "Something to share",
                text: "A glimpse from our café. Ask us about today’s bites.",
              },
              {
                image: photos.bite,
                title: "Little moments of joy",
                text: "Good company deserves a little something on the side.",
              },
            ].map((item) => (
              <article className="photo-item" key={item.title}>
                <div className="photo-wrap">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="text-center">
          <span className="section-label">The simple things, done warmly</span>
          <h2>Make yourself at home.</h2>
        </div>
        <div className="reason-grid">
          {[
            {
              Icon: Coffee,
              title: "A comforting cup",
              text: "From a refreshing lemon tea to a hot coffee, there’s a little pause waiting for you.",
            },
            {
              Icon: Users,
              title: "Room for connection",
              text: "Catch up, check in, or simply enjoy being together. Every conversation has a place here.",
            },
            {
              Icon: Heart,
              title: "Your neighbourhood spot",
              text: "An easy stop on Station Road, with little moments that fit into your everyday.",
            },
          ].map(({ Icon, title, text }) => (
            <article key={title}>
              <Icon size={28} strokeWidth={1.3} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="ambience">
        <img src={photos.exterior} alt="Chai & Co. café lit up in the evening" loading="lazy" />
        <div>
          <span className="eyebrow justify-center">Meet you at Chai & Co.</span>
          <h2>
            A familiar place.
            <br />A fresh conversation.
          </h2>
          <Button asChild variant="hero" className="mt-6">
            <Link to="/gallery">
              Take a look around <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="section rating-band">
        <span className="section-label">A little love from our neighbourhood</span>
        <h2>Good company. Happy cups.</h2>
        <div className="stars">
          {[1, 2, 3, 4, 5].map((n) => (
            <Star key={n} size={19} fill={n < 5 ? "currentColor" : "none"} />
          ))}
        </div>
        <p className="text-muted-foreground text-sm">4.2 out of 5 · 11 Google reviews</p>
        <a href={maps} target="_blank" rel="noreferrer" className="text-link mt-5">
          See Chai & Co. on Google <ArrowUpRight size={14} />
        </a>
      </section>
      <section className="soft-band">
        <div className="section">
          <div className="section-heading">
            <div>
              <span className="section-label">Little glimpses, lovely moments</span>
              <h2>Life at Chai & Co.</h2>
            </div>
            <a href={instagram} target="_blank" rel="noreferrer" className="text-link">
              <Instagram size={15} /> Follow along
            </a>
          </div>
          <div className="instagram-grid">
            {[photos.chai, photos.pizza, photos.interior, photos.bite].map((src, i) => (
              <a key={src} href={instagram} target="_blank" rel="noreferrer">
                <img
                  src={src}
                  alt={
                    [
                      "Chai on our café table",
                      "Pizza at Chai & Co.",
                      "Inside our café",
                      "A café quick bite",
                    ][i]
                  }
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
      <ReservationCTA />
    </CafeLayout>
  );
}
