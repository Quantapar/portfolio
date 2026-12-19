import { getProjectsByType, projects, type Project } from "./projects";
import type { Tweet } from "./tweets";
import generatedTweets from "./tweets.generated.json";

// Written by scripts/tweets.ts from the links in tweets.ts, and committed so it never depends on X.
const tweets = generatedTweets as Tweet[];

/** One thumbnail in a work grid. */
export type WorkItem = {
    key: string;
    title: string;
    /** One line on what it is. Not shown: read out by screen readers and by crawlers. */
    summary?: string;
    image: string;
    /** A looping clip that plays in place of the image. */
    video?: string;
    /** A path on this site, or a full URL that opens in a new tab. */
    to: string;
};

function projectTitle(project: Project) {
    return `${project.title1} ${project.title2}`.trim();
}

/** Identifies a piece wherever it appears: its post id when it came from X, else its slug. */
export function workKey(project: Project) {
    return project.postUrl?.match(/status\/(\d+)/)?.[1] ?? project.slug;
}

function toItem(project: Project): WorkItem {
    return {
        key: workKey(project),
        title: projectTitle(project),
        summary: project.summary,
        image: project.src,
        to: project.opensLive && project.liveUrl ? project.liveUrl : `/work/${project.slug}`,
    };
}

// Posts whose component is rebuilt here open that live page instead of the post.
const liveByPostId = new Map(
    projects.flatMap((project) => {
        const id = project.postUrl?.match(/status\/(\d+)/)?.[1];
        return id ? [[id, project] as const] : [];
    }),
);

/** Work shared on X, in the order set in tweets.ts. */
const postedItems: WorkItem[] = tweets.flatMap((tweet) => {
    if (!tweet.media) return [];

    const live = liveByPostId.get(tweet.id);

    return [
        {
            key: tweet.id,
            title: live ? projectTitle(live) : tweet.text.split("\n")[0],
            summary: live?.summary,
            image: tweet.media.src,
            video: tweet.media.video,
            to: live ? `/work/${live.slug}` : tweet.url,
        },
    ];
});

/** Experiments rebuilt here that have no post on X yet. Giving one a `postUrl` hands it over to the list above. */
const unpostedItems: WorkItem[] = getProjectsByType("component")
    .filter((project) => project.src && !project.postUrl)
    .map((project) => ({ ...toItem(project), video: project.videoSrc }));

/** An unposted experiment that has a set place in the full list: its slug, and the post it follows. */
const PLACED_AFTER: Record<string, string> = {
    "address-card": "2106110424676802947", // FAQ in motion
};

/** The six pieces shown on the home page, in display order: a post id, or the slug of an unposted experiment. All are videos, so the grid moves. */
const HOME_KEYS = [
    "2068122566859149516", // gooey letter morph
    "earth-timeline",
    "gta-disc",
    "2107981350540280266", // skeuomorphic controls
    "2106481012205351264", // gooey interaction
    "2106148793901289662", // lil gooey toggle
];

export const homeItems = HOME_KEYS.flatMap(
    (key) => [...postedItems, ...unpostedItems].find((item) => item.key === key) ?? [],
);

const laterPosts = postedItems.filter((item) => !homeItems.includes(item));
const laterUnposted = unpostedItems.filter((item) => !homeItems.includes(item));

/** The post an unposted experiment is placed after, if it has a place and that post is still listed. */
function placedAfter(item: WorkItem) {
    return laterPosts.find((post) => post.key === PLACED_AFTER[item.key]);
}

/**
 * The full list opens with the same six, in the same order, as the home page.
 * Someone arriving from there sees the grid they just left, and anything new starts at the seventh.
 */
export const experimentItems: WorkItem[] = [
    ...homeItems,
    ...laterUnposted.filter((item) => !placedAfter(item)),
    ...laterPosts.flatMap((post) => [post, ...laterUnposted.filter((item) => placedAfter(item) === post)]),
];

export const projectItems = getProjectsByType("product").map(toItem);
