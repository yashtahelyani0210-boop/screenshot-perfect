import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { CafeLayout, PageTop, ReservationCTA } from "@/components/cafe-layout";
import { Button } from "@/components/ui/button";
import { menuItems, pageHead, whatsapp } from "@/lib/cafe";
export const Route = createFileRoute("/menu")({
  head: () =>
    pageHead(
      "Our Menu",
      "Explore lemon tea at ₹20 and hot coffee at ₹30 at Chai & Co., Durg. Enquire about our final chai and quick bites menu.",
    ),
  component: MenuPage,
});
function MenuPage() {
  const [category, setCategory] = useState("All");
  return (
    <CafeLayout>
      <PageTop
        label="Something for your little pause"
        title="Our Menu"
        description="Comfort in a cup. A little something to go with it."
      />
      <section className="section">
        <div className="menu-tabs" role="group" aria-label="Menu categories">
          {["All", "Tea & Chai", "Coffee", "Quick Bites"].map((c) => (
            <Button
              key={c}
              variant={category === c ? "cafe" : "outline"}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </Button>
          ))}
        </div>
        {category === "Quick Bites" ? (
          <div className="text-center py-10">
            <h2>A little something on the side.</h2>
            <p className="text-muted-foreground mt-4">
              Our final quick bites menu is awaiting owner confirmation.
              <br />
              Ask the café what’s available today.
            </p>
          </div>
        ) : (
          <div className="menu-list">
            {menuItems
              .filter((i) => category === "All" || i.category === category)
              .map((i) => (
                <article key={i.name} className="menu-entry">
                  <div className="menu-entry-head">
                    <h3>{i.name}</h3>
                    {"price" in i ? (
                      <span className="price">₹{i.price}</span>
                    ) : (
                      <span className="draft-label">Awaiting confirmation</span>
                    )}
                  </div>
                  <p>{i.description}</p>
                  {!("price" in i) && (
                    <p className="draft-label">
                      Draft listing · price and availability to be confirmed
                    </p>
                  )}
                </article>
              ))}
          </div>
        )}
        <div className="text-center mt-12">
          <p className="form-note mb-5">
            Have something in mind? Check today’s menu with the café.
          </p>
          <Button asChild variant="cafe">
            <a
              href={`${whatsapp}?text=${encodeURIComponent("Hello Chai & Co.! Could you share your current menu?")}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle /> Enquire on WhatsApp
            </a>
          </Button>
        </div>
      </section>
      <ReservationCTA />
    </CafeLayout>
  );
}
