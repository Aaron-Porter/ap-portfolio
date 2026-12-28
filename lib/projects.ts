export type MediaItem = {
  src: string;
  alt: string;
  type?: "image" | "video";
  layout?: "full" | "half" | "third";
  tabletSpan?: 3 | 4;
  ratio: number;
  caption?: string;
};

export type IconName = "tree" | "message" | "refresh" | "page" | "code" | "pie" | "folder" | "report" | "smile";

type ProjectSection = {
  title: string;
  items: (MediaItem | { icon: IconName; caption: string })[];
  roomyCards?: boolean;
};

export type Project = {
  slug: string;
  name: string;
  role: string;
  start: string;
  end: string;
  title: string;
  hero: MediaItem;
  about?: { title: string; body: string }[];
  sections: ProjectSection[];
};

const fableFullHeights: Record<string, number> = {
  "ULnDEX8B51HAkbRVW6j9CBgD58.png": 871.4296875,
  "mOmv1Pj6aO1BVK2j4BzRDoE.png": 551.828125,
  "ldMd5itBqP8eRoqljhiH7zQ4ghs.png": 551.828125,
  "UZaZ8ttoysJ4vLo17DdIaTpEFPg.png": 551.828125,
  "3hCBZAoq2v2lviKvXdVDAJXn1Fg.png": 644.7265625,
  "3RJVD3tAw4KW5MinqXCMnF0EIdM.png": 644.7265625,
  "xy8vuVxYbqVCXhmnvXYn4149y4.png": 542.984375,
  "05Ko7B92P62VwYV635ajioGV3ms.png": 803.96875,
  "nLJpGyXeETfV2LlBa6yaitSB5k.png": 561.78125,
  "bFnZv2vYP7LHSu8jJAQF5QB2D4.png": 561.78125,
  "bu7lxmQNlf2kTyNRCvNdZLBnltA.png": 661.3125,
  "Gv1MGE16CNMyTbVIUVilswojbFY.png": 661.3125,
  "cq7lZjDRIR0Hm8TQoOsIb5E2ow.png": 473.3125,
  "F9qv3lfB1U2waotCiNxduNCwkQ.png": 583.8984375,
  "aJGKFkyK52v6EaTEHzh79cEt7M.png": 871.4296875,
  "CNSOa6DWl24MrerFilegRuhIXG8.png": 871.4296875,
};

const fable = (
  name: string,
  alt: string,
  layout: MediaItem["layout"] = "full",
  tabletSpan?: MediaItem["tabletSpan"],
): MediaItem => ({
  src: `/assets/fable/${name}`,
  alt,
  layout,
  tabletSpan,
  ratio: layout === "full" ? 1128 / fableFullHeights[name] : 1,
});

export const projects: Record<string, Project> = {
  fable: {
    slug: "fable",
    name: "Fable",
    role: "Head of Design",
    start: "2022",
    end: "2024",
    title: "Defining the future of creative workflows",
    hero: fable("ULnDEX8B51HAkbRVW6j9CBgD58.png", "Fable’s canvas and timeline with a social media campaign open"),
    sections: [
      {
        title: "Designed an intuitive canvas interface for creating, transforming, and animating objects",
        items: [
          fable("VLjcz0ULkYr1PC3REngTpwhgllg.png", "A straight path drawn between two points with the pen tool", "third"),
          fable("B7AS71dqlpc8cDTKj18I9FkZOI.png", "A Bézier curve with a vertical handle", "third"),
          fable("y262AjclEN69Afzh3oU8JgijuFI.png", "Editing both handles on the middle point of a curve", "third"),
          fable("kXI23keliBeb8OuUKIztfX5bxw.png", "Reshaping a circular path", "half"),
          fable("zoa4hCZ5z7Z6jhJiLmqPmVXZAc.png", "Selecting points on a vector outline", "half", 4),
          fable("mOmv1Pj6aO1BVK2j4BzRDoE.png", "A spacecraft following a curved motion path"),
          fable("ldMd5itBqP8eRoqljhiH7zQ4ghs.png", "A yellow square leaving a trail along a path"),
          fable("miFpAimjV4QGmm0DNopxbALrYWM.png", "Transformation axes on a yellow rectangle", "half"),
          fable("szw8CCN4oRWlcIm5gvuTUpsq86k.png", "A rotation handle on a tilted square", "half"),
          fable("5w2sl2bEg0ta34F9uskcOFQDFKQ.png", "Alignment guides crossing a rectangle", "half"),
          fable("jwOAJ6PBOHL8rDnNNPeMTTqPvtQ.png", "Scale handles around a selected shape", "half"),
          fable("UZaZ8ttoysJ4vLo17DdIaTpEFPg.png", "Split preview of folded abstract surfaces"),
        ],
      },
      {
        title: "Built a creative system where diverse features became modular, interoperable building blocks",
        items: [
          fable("3hCBZAoq2v2lviKvXdVDAJXn1Fg.png", "Gradient, color and image fill pickers"),
          fable("3RJVD3tAw4KW5MinqXCMnF0EIdM.png", "Layer fill controls for a pale green circle"),
          fable("fRwu3TVPmKGPK57XjHmvvNN5xo.png", "Replacing a video clip from the asset library", "half", 3),
          fable("W1NOkzLJqX42HogmiIiCBnKInBA.png", "A library of layer transitions", "half", 3),
          fable("xy8vuVxYbqVCXhmnvXYn4149y4.png", "Timeline rulers at different zoom levels"),
          fable("05Ko7B92P62VwYV635ajioGV3ms.png", "Playheads and time ranges at different zoom levels"),
          fable("sAFvg9Rk7D6lAmWW7MqITqjuw.png", "Clip trimming handles and selection states", "half"),
          fable("h2fcQ7ORYcRm3qOKEx7d8LbM.png", "Cropping frames in a filmstrip", "half"),
          fable("Zz5gBQQzznOSiyXD5fy0SSyIrxg.png", "Reordering layers in the timeline", "half"),
          fable("aFTK07CAK7UKSU7h4PPPPCF3G4.png", "Moving layers into a group", "half"),
          fable("nLJpGyXeETfV2LlBa6yaitSB5k.png", "A multitrack composition with keyframes"),
          fable("bFnZv2vYP7LHSu8jJAQF5QB2D4.png", "A halftone photo and its effects panel"),
          fable("bu7lxmQNlf2kTyNRCvNdZLBnltA.png", "Connections between effect properties"),
          fable("Gv1MGE16CNMyTbVIUVilswojbFY.png", "Branching connections between text and layer controls"),
          fable("fqRsZqiWyfQ6ZnwuNIq6kmxR07E.png", "Selecting a transform property in a landscape composition", "half"),
          fable("3TvBezQJZTTcQtX5WQaxwKpWiQ.png", "Linking a fill to the primary color variable", "half"),
          fable("3QpSiuCFdFFIFUCgy4vRCRDy4sk.png", "Editing a color variable", "half"),
          fable("dRWNHQvPyc0MDILFHwtBCXpyQmw.png", "Template variables for a running shoe ad", "half"),
        ],
      },
      {
        title: "Empowered designers to transform creations into reusable tools — scaling high-quality, on-brand content across teams.",
        items: [
          fable("cq7lZjDRIR0Hm8TQoOsIb5E2ow.png", "A library of reusable brand assets"),
          fable("F9qv3lfB1U2waotCiNxduNCwkQ.png", "Six versions of a running shoe ad"),
          fable("A1ZaiDjJSGBNmlze4ZDZyxF7qA.png", "The Publish Library dialog", "half"),
          fable("mLbJ19XZcDR8tnUsbvE8o7eC6aA.png", "Shared project permissions", "half"),
          fable("aJGKFkyK52v6EaTEHzh79cEt7M.png", "A gallery of Burger King campaign assets"),
          fable("CNSOa6DWl24MrerFilegRuhIXG8.png", "Customizing a podcast video template"),
        ],
      },
      {
        title: "Engineered & launched a novel pipeline for steering diffusion models with motion graphics",
        items: [
          { src: "/assets/fable/WrD2usJwAXvZOQC51BJaeYHaY.mp4", alt: "Fable’s motion graphics editor generating a scene with a tree", type: "video", ratio: 1128 / 683.4296875 },
          { src: "/assets/fable/0buiGBSOqmUaSrbam02TUWwg8g.mp4", alt: "A trail of color following a motorcyclist through the woods", tabletSpan: 3, type: "video", layout: "half", ratio: 1 },
          { src: "/assets/fable/iVcGVqr34wOfc7zDCuCe5hXxDsE.mp4", alt: "Sunlight streaming through painted stone arches", tabletSpan: 3, type: "video", layout: "half", ratio: 1 },
        ],
      },
    ],
  },
  carefull: {
    slug: "carefull",
    name: "Carefull",
    role: "Design Lead",
    start: "2020",
    end: "2021",
    title: "Empowering financial caregivers with simplicity, safety, and transparency.",
    hero: { src: "/assets/carefull/0TQtGllWfcC5wImRRWsS4btVi8.webp", alt: "A portrait of two generations framed by a purple ring", ratio: 1128 / 656.890625 },
    about: [
      {
        title: "Our Customers",
        body: "An estimated 45 million Americans are financial caregivers — adult children responsible for the financial well-being of their aging parents. They pay bills, haggle with utilities, plan for their future, and pay for things they need — all while managing their own financial and family life.",
      },
      {
        title: "Their Problems",
        body: "Confusing forms, unsustainable spending behavior, inscrutable legal processes, fraud, abuse — caregivers face a broad set of issues, only compounded by the emotional complexity of a shifting power dynamic in their parental relationship.",
      },
      {
        title: "Constraints",
        body: "I joined Carefull at the very beginning of its life (employee 2). Velocity was the life-blood of the business, we needed high-conviction design artifacts produced every single day. Our mantra was to understand quickly, ship needed functionality, and iterate relentlessly.",
      },
      {
        title: "My Role",
        body: "As the lead designer (and only designer), my responsibilities were broad and intertwined in every portion of our operations. I served as researcher, brand designer, UX designer, UI designer, & front-end developer.",
      },
    ],
    sections: [
      {
        title: "I used research to build a deep understanding of our customers & inform product decisions.",
        items: [
          {
            icon: "message",
            caption: "Conducted 1:1 qualitative research sessions with financial caregivers to create a ground truth by which to guide product decisions.",
          },
          {
            icon: "pie",
            caption: "Aided our head of growth in the formulation of quantitative studies to better understand our market and larger customer trends.",
          },
          {
            icon: "report",
            caption: "Built foundational artifacts to give our team insight into the experiences, responsibilities, and needs of our customers.",
          },
          {
            icon: "refresh",
            caption: "Conducted synchronous & asynchronous usability tests on our interface touchpoints.",
          },
          {
            icon: "smile",
            caption: "Met with users to understand how our product fit into their life & guide iterations of our offering.",
          },
          {
            icon: "page",
            caption: "Ran workshops with our founding team to shape our company & product thinking.",
          },
        ],
      },
      {
        title: "I crafted a brand that communicates trust, understanding, and a focus on generational bonds.",
        items: [
          {
            src: "/assets/carefull/6UtO5HoSD5sJFd0WJhdLoyKkx08.webp", alt: "The Carefull wordmark", layout: "half", ratio: 1,
            caption: "Our wordmark needed to feel mature & institutional, like a bank, while retaining a sense of approachability and warmth.",
          },
          {
            src: "/assets/carefull/Pu9YPnP1wocS9TbQRZJUhZ8EQc.webp", alt: "Carefull’s dotted circular symbol", layout: "half", ratio: 1,
            caption: "Our symbol conveys the idea of independent parts of a family coming together to create a larger whole.",
          },
          {
            src: "/assets/carefull/bWokT4IytA09IUKm3CZHZNdnG4U.webp", alt: "Family photos from past and present", ratio: 1128 / 653,
            caption: "Inspired by the feeling of sorting through the family photo album, we utilized a mixture of modern & archival photos to create a visual motif that evokes ideas of family, generations, and the things that connect them.",
          },
          {
            src: "/assets/carefull/7clZsC7jXbEgfEJYaBsnCIVk6M.webp", alt: "Carefull stationery and printed cards", layout: "half", ratio: 1,
            caption: "Built supporting material to extend our brand off the screen.",
          },
          {
            src: "/assets/carefull/haLhhxfKavykfs3HKh1iAKnUU.webp", alt: "The cover of the Financial Caregiving Roadmap", layout: "half", ratio: 1,
            caption: "Helped guide the creation of educational content.",
          },
          {
            src: "/assets/carefull/LUq5MaUX1ESuM8TlIj0nYGk2sdY.mp4", alt: "A tour of the Carefull website", type: "video", ratio: 1128 / 809,
            caption: "Designed & built all aspects of our website. I assembled templates & styles in Webflow to enable our marketing team to independently test & evolve our communication efforts over time.",
          },
        ],
      },
      {
        title: "Designed every experience touchpoint across the service in lock-step with engineering, business, & growth.",
        roomyCards: true,
        items: [
          {
            icon: "tree",
            caption: "Uncovered user journeys, mapped flows, built wireframes, and constructed prototypes to shape our product.",
          },
          {
            icon: "refresh",
            caption: "Used quantitative & qualitative data from our customers to iterate and ship constant UX improvements.",
          },
          {
            src: "/assets/carefull/30PIc9cPLO4Fcp29wOlyNL2nxAU.webp", alt: "Mobile onboarding screens for Carefull", ratio: 1128 / 711,
            caption: "Designed every screen & state of the Carefull App. An experience that gives children increased insight into the financial life of their parent.",
          },
          {
            src: "/assets/carefull/ikHhDqedWmsWEyVU4XxUv1w3A.webp", alt: "A bill notification on a phone lock screen", layout: "half", ratio: 552 / 687,
            caption: "Users receive timely alerts so that they can worry less and insure things are going smoothly.",
          },
          {
            src: "/assets/carefull/mEueHREkbLH38Y9ITbyBxAdz6EI.webp", alt: "A duplicate transaction alert in Carefull", layout: "half", ratio: 552 / 687,
            caption: "The app provides a set of intelligent alerts that look for patterns in their financial behavior and calls out when there may be an issue.",
          },
          {
            src: "/assets/carefull/VvWe3oPPt45VJzoEEbEemB9qU.webp", alt: "Carefull email templates on mobile", ratio: 1128 / 711,
            caption: "Designed email template to keep our messaging with users on brand and effective.",
          },
          {
            src: "/assets/carefull/1zFygPLAsmpy17SJZpUPjVggdH4.webp", alt: "Carefull’s interface components and brand system", ratio: 1128 / 889,
            caption: "Built and managed our design component system to insure consistency and easy iteration. Worked closely with engineers & contributed directly to our React Native codebase.",
          },
        ],
      },
    ],
  },
  wayfair: {
    slug: "wayfair",
    name: "Wayfair",
    role: "UX Design Lead",
    start: "2018",
    end: "2022",
    title: "Building the future of how Wayfair Partners process millions of orders per week.",
    hero: { src: "/assets/wayfair/xrg7jYtKyjL7jg3Jbamb0nHtTc.webp", alt: "A furnished living room from Wayfair", ratio: 1128 / 594 },
    about: [
      { title: "The Brief", body: "Wayfair partnered with TTF at the end of 2018. We were tasked with embedding our team inside Wayfair to help revitalize & redesign aspects of Partner Home, the system they provide to fulfillment partners. Over the years, this system had drifted further and further away from the real needs of users, and as the company scaled, the friction became measurable." },
      { title: "The Opportunity", body: "The disconnect between user needs and the provided tools materialized in direct impact on the efficiency, and bottom line, of the business. We were tasked with a ground-up redesign of their order management system. But to deliver on this goal, we needed to develop a deep understanding of their partner's day-to-day processes, environments, and bottlenecks. We would then use those learnings to help inform a system designed to help partners be successful." },
      { title: "Constraints", body: "Working on a complicated enterprise tool as an outside consultant isn’t for the faint of heart. No interface alone can solve experience problems that extend far outside the realm of digital interaction. A system with dependencies intertwined across the organization — this was an exercise of untangling business processes, socializing design decisions, and creating a shared language of understanding." },
      { title: "My Role", body: "As UX Design Lead, my responsibilities were critical to the success of the project. I conducted on-site & remote research sessions, created alignment across many product teams via research reports, documented & helped evolve the internal processes behind the interface, and designed and led development of interface prototypes." },
    ],
    sections: [
      {
        title: "Built a deep understanding of our users through research & democratized access to learnings across the organization.",
        items: [
          {
            icon: "tree",
            caption: "Visited dozens of partners across the US & the UK to conduct on-site contextual research sessions. This allowed us to create a comprehensive picture of their working environment, internal processes, and more personally understand the humans that interact with the system on a daily basis.",
          },
          {
            icon: "folder",
            caption: "Documented, cataloged, & organized our research into a robust library. This allowed any stakeholder to browse the complete archive of our research. With full transcipts & video recordings, any team member could easily uncover examples of user feedback relevant to their product area.",
          },
          {
            src: "/assets/wayfair/Aul9ho9YbVDbjDKPvUbIoxbknkw.webp", alt: "A discussion on the warehouse floor", ratio: 1128 / 653,
            caption: "Behind the scenes of one our warehouse visits. This is my team members, Phil & Matthew, discussing a partner's process for handling fulfillment.",
          },
          {
            icon: "report",
            caption: "Synthesized research data into reports & presentations to make user insights actionable and digestible for all stakeholders.",
          },
          {
            icon: "page",
            caption: "Helped to facilitate workshops with internal teams to encourage & identify opportunities for UX research practices.",
          },
        ],
      },
      {
        title: "Designed, developed, & tested a vision for how to evolve the toolset for partners.",
        items: [
          {
            icon: "tree",
            caption: "Audited the current toolset & worked with stakeholders across the organization to create an accurate map of the many intertwined business processes and logistical dependencies.",
          },
          {
            icon: "tree",
            caption: "Utilized our research finding to redesign the toolset from first principles, addressing sources of friction & reorganizing the system to align with how they truly approach their tasks.",
          },
          {
            icon: "code",
            caption: "Built prototypes up and down the fidelity chain, from card sorting, to click-throughs, to a fully functioning coded front-end to test the more complicated stateful flows.",
          },
          {
            icon: "smile",
            caption: "Took our prototypes on the road and had users test them in their workplace. Getting feedback on how this new toolset would fit into their job.",
          },
        ],
      },
    ],
  },
  youtube: {
    slug: "youtube",
    name: "YouTube",
    role: "UX Design Lead",
    start: "2017",
    end: "2018",
    title: "Elevating the experience of premium content across YouTube.",
    hero: { src: "/assets/youtube/UBKMdlAAl7RFSNPnGEMpQnZgWg.png", alt: "The YouTube Premium logo", ratio: 1128 / 594 },
    about: [
      { title: "The Problem", body: "YouTube is the center of the universe for video on the internet. But from the beginning, its been optimized for one-off medium length content. So when we began investing heavily in original episodic & long-form programming, we needed to intentionally design for the experience of consuming that type of content." },
      { title: "The Opportunity", body: "Our hypothesis was that premium content deserved to be encompanied by a premium experience. And by creating a distinct experience for our subscribers, we could make our offering more desirable & useful." },
      { title: "Constraints", body: "Working inside of a large institution with a rich legacy of UX patterns is challenging enough, but when you purposely seek to break those patterns to solve for a new use-case, you must move slowly & ensure you works in-sync with every stakeholder." },
      { title: "My Role", body: "As a User Experience Designer at Google, I led interaction design for all of the Premium Original Content surfaces across YouTube. I was responsible for identifying opportunities, designing solutions, and working with the broader team to bring them to fruition." },
    ],
    sections: [
      {
        title: "I guided interaction design for the evolution of our Premium offering",
        items: [
          {
            icon: "tree",
            caption: "Worked with our research team to define critical user journeys for our product area. Product decisions were then measured by their impact against these journeys — giving design & research metrics by which to enact change.",
          },
          {
            icon: "message",
            caption: "Worked with our research team to conduct an ethnographic research trip in Japan to uncover patterns specific to the market and test prototypes with users.",
          },
          {
            src: "/assets/youtube/n2SkXzpAaBdClOoxFWgWcoJROA.jpg", alt: "Pedestrians crossing a busy intersection in Tokyo", ratio: 1128 / 653,
            caption: "We spent 2 weeks in Tokyo, Japan. Visiting YouTube users in their home — learning about their lifestyle, desires, & video consumption behaviors.",
          },
          {
            icon: "refresh",
            caption: "Built prototypes of conceptual features & quality of life improvements for our Premium Subscribers. Aiming to improve the experience as a die-hard YouTube fan.",
          },
          {
            icon: "page",
            caption: "Lead a cross-functional sprint with stakeholders from across the product area. Utilizing the existing knowledge and organizational learnings of my peers to inform our projects.",
          },
          {
            src: "/assets/youtube/pDz9uv9rtJbKdVvkw6iQVSFf6s.png", alt: "A grid of YouTube Originals on mobile", layout: "half", ratio: 552 / 765.546875,
            caption: "Contributed to the evolution of our Premium Content surfaces. Creating visual patterns that were distinct from traditional YouTube content.",
          },
          {
            src: "/assets/youtube/tFaSqW3N2fTTS5eOGpW9Qcaok.png", alt: "A series detail screen on mobile", layout: "half", ratio: 552 / 765.546875,
            caption: "Lead interaction design on a new detail page for Premium show & movies. Creating patterns that allowed a user to resume from where they left off, track their progress on episodic content, and view related content like trailers & extras.",
          },
          {
            src: "/assets/youtube/DSc2Ih7tF5fGnhXGd6Dj71NuI.png", alt: "The YouTube Gaming desktop interface", ratio: 1128 / 632.484375,
            caption: "Design by the YouTube Gaming Team. The patterns we helped to establish for our detail pages were adopted & evolved by other team across the organization.",
          },
        ],
      },
      {
        title: "Made an impact across the company.",
        items: [
          {
            icon: "code",
            caption: "Identified a gap in our asset creation workflow that created friction & excessive manual labor. So I built an internal tool to automate portions of the process. Giving autonomy to our counterparts.",
          },
          {
            icon: "pie",
            caption: "Worked with our growth team to reduce churn by implementing a post-cancellation recovery flow. The insights gathered went on to motivate retargeting and re-engagement initiatives.",
          },
          {
            icon: "message",
            caption: "Helped to organize an internal conference that was attended by individuals from across Google products, offices, & countries.",
          },
        ],
      },
    ],
  },
};

export const publicPaths = ["/", ...Object.keys(projects).map((slug) => `/projects/${slug}`), "/about"];
