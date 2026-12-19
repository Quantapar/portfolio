import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { WorkItem } from "../../data/work";
import { workTransitionName } from "../../lib/routeTransition";
import { TransitionLink } from "../ui/TransitionLink";
import { preloadProjectPreview } from "./previews";

type WorkGridProps = {
  items: WorkItem[];
};

/** How long the cursor may rest in a gap between thumbnails before the grid lets go of its fade. */
const HOLD_MS = 500;

/** How long the cursor must rest on a thumbnail before its page starts loading. */
const PRELOAD_DELAY_MS = 80;

/** The piece a thumbnail opens on this site, if it opens one. */
function liveSlug(item: WorkItem) {
  return item.to.startsWith("/work/") ? item.to.slice("/work/".length) : null;
}

/** A silent clip that plays only while it is on screen. */
function LoopingVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    // With reduced motion the poster frame stands in for the clip.
    if (!video || shouldReduceMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className="size-full object-cover"
    />
  );
}

function Thumbnail({ item }: { item: WorkItem }) {
  return (
    <span
      // 16:10 is the shape the clips and screenshots were recorded in, so nothing is cut off the sides.
      className="block aspect-[16/10] overflow-hidden bg-background ring-1 ring-foreground/5"
      style={{ viewTransitionName: workTransitionName(item.key) }}
    >
      {item.video ? (
        <LoopingVideo src={item.video} poster={item.image} />
      ) : (
        <img
          src={item.image}
          alt=""
          loading="lazy"
          draggable={false}
          className="size-full object-cover"
        />
      )}
    </span>
  );
}

/** The link's name, and the words a crawler gets for a thumbnail it cannot watch. */
function EntryText({ item }: { item: WorkItem }) {
  return (
    <span className="sr-only">
      {item.summary ? `${item.title}: ${item.summary}` : item.title}
    </span>
  );
}

/** Thumbnails only: the picture is the label, and the page behind it carries the words. */
export function WorkGrid({ items }: WorkGridProps) {
  // The piece the cursor last touched stays lit while the cursor crosses the gaps,
  // so the others don't flash back to full and dim again on the way to the next one.
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const releaseTimer = useRef<number | null>(null);
  const preloadTimer = useRef<number | null>(null);

  const cancelRelease = () => {
    if (releaseTimer.current !== null) {
      window.clearTimeout(releaseTimer.current);
      releaseTimer.current = null;
    }
  };

  const cancelPreload = () => {
    if (preloadTimer.current !== null) {
      window.clearTimeout(preloadTimer.current);
      preloadTimer.current = null;
    }
  };

  useEffect(
    () => () => {
      cancelRelease();
      cancelPreload();
    },
    [],
  );

  const entryProps = (item: WorkItem) => {
    const slug = liveSlug(item);

    return {
      title: item.title,
      className: "work-entry block",
      "data-active": item.key === activeKey ? "" : undefined,
      onPointerEnter: (event: PointerEvent<HTMLAnchorElement>) => {
        // Touch has no hover: dimming there would stick after a tap, and its press,
        // below, is the first sign of interest there is.
        if (event.pointerType !== "mouse") return;

        cancelRelease();
        setActiveKey(item.key);
        cancelPreload();

        // A cursor only crossing the grid leaves before this fires, so nothing is fetched for it.
        if (slug) {
          preloadTimer.current = window.setTimeout(() => {
            preloadTimer.current = null;
            preloadProjectPreview(slug, "hover");
          }, PRELOAD_DELAY_MS);
        }
      },
      onPointerLeave: () => {
        cancelPreload();

        // Crossing a gap takes a moment and lands on the next piece, which cancels this.
        // A cursor that stays in the gap is no longer looking at anything, so the fade lifts.
        cancelRelease();
        releaseTimer.current = window.setTimeout(() => {
          releaseTimer.current = null;
          setActiveKey(null);
        }, HOLD_MS);
      },
      // A press is no longer a guess.
      onPointerDown: () => {
        if (slug) preloadProjectPreview(slug, "press");
      },
    };
  };

  return (
    // Two across on phones, so a long list is half as far to scroll.
    <div
      className="work-grid grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6"
      data-dimming={activeKey === null ? undefined : ""}
      // Leaving the grid altogether lifts the fade at once.
      onPointerLeave={() => {
        cancelRelease();
        setActiveKey(null);
      }}
    >
      {items.map((item) =>
        item.to.startsWith("/") ? (
          <TransitionLink key={item.key} to={item.to} {...entryProps(item)}>
            <Thumbnail item={item} />
            <EntryText item={item} />
          </TransitionLink>
        ) : (
          <a
            key={item.key}
            href={item.to}
            target="_blank"
            rel="noreferrer"
            {...entryProps(item)}
          >
            <Thumbnail item={item} />
            <EntryText item={item} />
          </a>
        ),
      )}
    </div>
  );
}
