import { createFileRoute } from "@tanstack/react-router";
import { CafeLayout, PageTop, ReservationCTA } from "@/components/cafe-layout";
import { photos, pageHead } from "@/lib/cafe";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Us",
      "Meet Chai & Co., a welcoming neighbourhood café in Durg for chai, coffee and time together.",
    ),
  component: About,
});
function About() {
  return (
    <CafeLayout>
      <PageTop
        label="A cup of warmth. A place to connect."
        title="More Than Just a Cup of Chai."
        description="Some of the best moments happen when we slow down."
      />
      <section className="section intro-grid">
        <img
          className="intro-image"
          src={photos.chai}
          alt="Two cups of Chai & Co. chai ready to share"
        />
        <div>
          <span className="section-label">Our kind of togetherness</span>
          <h2>
            A little pause.
            <br />A lot of possibility.
          </h2>
          <p>
            At Chai & Co., a cup is an invitation. To step away from the rush, settle into a
            conversation, or spend a little time with yourself.
          </p>
          <p>
            Our corner of Station Road in Durg brings together refreshing beverages, an easygoing
            café setting, and the simple joy of good company. No occasion needed. Just come as you
            are.
          </p>
        </div>
      </section>
      <section className="soft-band">
        <div className="section intro-grid">
          <div>
            <span className="section-label">Your neighbourhood, your café</span>
            <h2>
              Good chai.
              <br />
              Better company.
            </h2>
            <p>
              A quick catch-up before the day begins. A coffee break in between. An evening
              conversation that goes a little longer. There’s room for the small moments here.
            </p>
            <p>We look forward to welcoming you to Chai & Co.</p>
          </div>
          <img
            className="intro-image"
            src={photos.exterior}
            alt="The real Chai & Co. storefront on Station Road"
            loading="lazy"
          />
        </div>
      </section>
      <ReservationCTA />
    </CafeLayout>
  );
}
