import './AboutSection.css';

export default function AboutSection() {
  return (
    <section className="about-split-section animate-in delay-2">
      <div className="about-title-col">
        <h2 className="about-main-heading serif-heading">
          CRAFTING MEANINGFUL<br />
          BRANDS <span className="ampersand">&amp;</span> INTUITIVE<br />
          EXPERIENCES
        </h2>
      </div>
      <div className="about-content-col">
        <p className="about-lead-text">
          Hey, I'm Kyla, a UI/UX and brand designer passionate about creating visually compelling and user-friendly digital experiences.
        </p>
        <p className="about-body-text">
          With a keen eye for aesthetics and a deep understanding of user behavior, I design brands and interfaces that not only look great but also resonate with audiences. Whether it's building a brand identity from the ground up or refining a digital product for seamless usability, I blend strategy, creativity, and functionality to bring ideas to life. Let's collaborate and make something extraordinary.
        </p>
      </div>
    </section>
  );
}
