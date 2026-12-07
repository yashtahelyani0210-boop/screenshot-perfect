import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { X } from "lucide-react";
import { CafeLayout, PageTop, ReservationCTA } from "@/components/cafe-layout";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { photos, pageHead } from "@/lib/cafe";
export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead(
      "Gallery",
      "See authentic photographs of Chai & Co.’s chai, café interiors, quick bites and Durg storefront.",
    ),
  component: Gallery,
});
const images = [
  { src: photos.chai, alt: "Chai for two at our café" },
  { src: photos.exterior, alt: "Our Station Road storefront at dusk" },
  { src: photos.pizza, alt: "A colourful pizza photographed at the café" },
  { src: photos.interior, alt: "Pendant lights and our café counter" },
  { src: photos.bite, alt: "A quick bite photographed at Chai & Co." },
];
function Gallery() {
  const [selected, setSelected] = useState<(typeof images)[number] | null>(null);
  return (
    <CafeLayout>
      <PageTop
        label="Through our lens"
        title="Little Glimpses. Real Moments."
        description="Our café, our cups, and the moments in between."
      />
      <section className="section">
        <div className="gallery-grid">
          {images.map((i) => (
            <Button
              variant="ghost"
              key={i.src}
              className="gallery-item"
              onClick={() => setSelected(i)}
              aria-label={`View ${i.alt}`}
            >
              <img src={i.src} alt={i.alt} loading="lazy" />
            </Button>
          ))}
        </div>
        <p className="form-note text-center mt-6">
          Photographs from Chai & Co. Menu availability may vary; please enquire with the café.
        </p>
      </section>
      <Dialog
        open={selected !== null}
        onOpenChange={(o) => {
          if (!o) setSelected(null);
        }}
      >
        <DialogContent className="max-w-3xl">
          <DialogTitle>{selected?.alt}</DialogTitle>
          {selected && (
            <img
              className="max-h-[75vh] w-full object-contain"
              src={selected.src}
              alt={selected.alt}
            />
          )}
        </DialogContent>
      </Dialog>
      <ReservationCTA />
    </CafeLayout>
  );
}
