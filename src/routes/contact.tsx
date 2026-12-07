import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Phone, MessageCircle, Instagram } from "lucide-react";
import { CafeLayout, PageTop } from "@/components/cafe-layout";
import { Button } from "@/components/ui/button";
import { address, phone, whatsapp, instagram, maps, pageHead } from "@/lib/cafe";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact & Visit Us",
      "Visit Chai & Co. on Station Road, beside Sachdev Furniture, Sindhi Colony, Durg. Call +91 79744 17500 or get directions.",
    ),
  component: Contact,
});
function Contact() {
  return (
    <CafeLayout>
      <PageTop
        label="We’ll put the chai on"
        title="Come on Over."
        description="Find your way to good chai and great company."
      />
      <section className="section contact-grid">
        <div>
          <div className="contact-detail">
            <h3>Find us in Durg</h3>
            <p>
              Chai & Co.
              <br />
              {address}, India.
            </p>
            <Button asChild variant="cafe" className="mt-5">
              <a href={maps} target="_blank" rel="noreferrer">
                Get Directions <ArrowUpRight />
              </a>
            </Button>
          </div>
          <div className="contact-detail">
            <h3>A good time to drop by</h3>
            <p>9:00 AM – 12:30 AM</p>
            <p className="form-note mt-2">
              Provisional hours · weekly timings awaiting owner confirmation. Please call before a
              late visit.
            </p>
          </div>
          <div className="contact-detail">
            <h3>Let’s connect</h3>
            <p>
              <a href={`tel:${phone}`}>+91 79744 17500</a>
            </p>
            <div className="button-row mt-5">
              <Button asChild variant="outline">
                <a href={`tel:${phone}`}>
                  <Phone /> Call Us
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={whatsapp} target="_blank" rel="noreferrer">
                  <MessageCircle /> WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={instagram} target="_blank" rel="noreferrer">
                  <Instagram /> Instagram
                </a>
              </Button>
            </div>
          </div>
        </div>
        <iframe
          className="map"
          title="Chai & Co., Station Road, Durg on Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://maps.google.com/maps?q=${encodeURIComponent("Chai & Co. " + address)}&output=embed`}
        />
      </section>
    </CafeLayout>
  );
}
