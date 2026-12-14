'use client';

interface StoryCaptionsProps {
  storyCopyRef: React.RefObject<HTMLDivElement | null>;
  panelRefs: React.RefObject<(HTMLDivElement | null)[]>;
}

const CHAPTERS = [
  {
    heading: (
      <>
        It starts
        <br />
        with <em>the good stuff.</em>
      </>
    ),
    description: (
      <>
        Crisp cabbage. Sweet carrots. A kick of spice.
        <br />
        Every little fold has a flavourful beginning.
      </>
    ),
  },
  {
    heading: (
      <>
        A little craft.
        <br />
        <em>A perfect fold.</em>
      </>
    ),
    description: (
      <>
        Fresh filling. Delicate dough.
        <br />
        Good things come together, one fold at a time.
      </>
    ),
  },
  {
    heading: (
      <>
        A little steam.
        <br />
        <em>A lot of comfort.</em>
      </>
    ),
    description: (
      <>
        Soft, warm folds, straight from the bamboo steamer.
        <br />
        Let us serve you something lovely.
      </>
    ),
  },
];

export function StoryCaptions({ storyCopyRef, panelRefs }: StoryCaptionsProps) {
  return (
    <div className="story-copy" ref={storyCopyRef}>
      <span className="eyebrow">INSIDE RIVERIT’S LITTLE KITCHEN</span>
      <div className="caption-stack">
        {CHAPTERS.map((chapter, index) => (
          <div
            key={index}
            className="caption-panel"
            aria-hidden={index === 0 ? 'false' : 'true'}
            ref={(el) => {
              panelRefs.current[index] = el;
            }}
          >
            <h2>{chapter.heading}</h2>
            <p>{chapter.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
