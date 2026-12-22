import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import App from "./App";
import { getApiBaseUrl } from "./components/Blogs";

const SAMPLE_BLOG_LIST = {
  count: 1,
  next: null,
  previous: null,
  results: [
    {
      id: "69b60874-7c5d-4a1f-9c42-b06e9c9e1ba5",
      title: "Simple Shortcuts & Setup Tweaks That Save Me Hours of Coding Every Week 🚀",
      slug: "simple-shortcuts-that-save-me-hours-of-coding-every-week",
      summary: "A quick summary of coding shortcuts.",
      banner_image:
        "http://127.0.0.1:8000/media/portfolio/blogs/banners/69b60874-7c5d-4a1f-9c42-b06e9c9e1ba5/Screenshot.png",
      video_url: null,
      author: "Divyanshu Soni",
      tags: "productivity, vscode",
      reading_time_minutes: 3,
      is_published: true,
      published_at: "2026-10-27T17:50:38.590647Z",
      created_at: "2026-10-27T17:50:38.590647Z",
      updated_at: "2026-10-27T18:57:37.357710Z",
    },
  ],
};

const SAMPLE_VIDEOS_LIST = [
  {
    id: "11111111-1111-1111-1111-111111111111",
    slug: "yt-vidclipper",
    title: "YT VidClipper Demo",
    playback_id: "sampleYtPlaybackId",
    updated_at: "2026-10-27T18:57:37.357710Z",
  },
  {
    id: "22222222-2222-2222-2222-222222222222",
    slug: "yt-vidclipper-mcp",
    title: "YT VidClipper MCP Demo",
    playback_id: "sampleMcpPlaybackId",
    updated_at: "2026-10-27T18:57:37.357710Z",
  },
  {
    id: "33333333-3333-3333-3333-333333333333",
    slug: "video_intro",
    title: "Video Introduction",
    playback_id: "sampleIntroPlaybackId",
    updated_at: "2026-10-27T18:57:37.357710Z",
  },
];

async function renderAppAndFlush() {
  render(<App />);
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
}

describe("Modular Warm Wireframe Portfolio", () => {
  const originalFetch = global.fetch;
  const originalScrollTo = window.scrollTo;
  const originalEnvApi = process.env.REACT_APP_API_BASE_URL;

  beforeEach(() => {
    window.history.pushState({}, "", "/");
    window.scrollTo = jest.fn();
    global.fetch = jest.fn((url) => {
      if (typeof url === "string" && url.includes("/api/portfolio/videos")) {
        return Promise.resolve({
          ok: true,
          json: async () => SAMPLE_VIDEOS_LIST,
        });
      }
      return Promise.resolve({
        ok: true,
        json: async () => SAMPLE_BLOG_LIST,
      });
    });
  });

  afterEach(() => {
    global.fetch = originalFetch;
    window.scrollTo = originalScrollTo;
    if (originalEnvApi === undefined) {
      delete process.env.REACT_APP_API_BASE_URL;
    } else {
      process.env.REACT_APP_API_BASE_URL = originalEnvApi;
    }
    window.history.pushState({}, "", "/");
  });

  test("renders top utility bar with contact details, headline, socials, resume, and email copy", async () => {
    const writeText = jest.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });

    await renderAppAndFlush();

    expect(
      screen.getAllByText(/backend engineer \(4\.5\+ yoe\)/i).length
    ).toBeGreaterThanOrEqual(1);
    expect(
      screen.getAllByRole("link", { name: /\+91 73729 58746/i }).length
    ).toBeGreaterThanOrEqual(1);

    const linkedinLinks = screen.getAllByRole("link", { name: /linkedin/i });
    expect(linkedinLinks[0]).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/divyanshusoni/"
    );

    const githubLinks = screen.getAllByRole("link", { name: /github/i });
    expect(githubLinks[0]).toHaveAttribute(
      "href",
      "https://github.com/divyanshusoni21"
    );

    const twitterLinks = screen.getAllByRole("link", { name: /twitter/i });
    expect(twitterLinks[0]).toHaveAttribute(
      "href",
      "https://x.com/Divyanshus061"
    );

    const resumeLinks = screen.getAllByRole("link", { name: /^resume$/i });
    expect(resumeLinks[0]).toHaveAttribute(
      "href",
      "https://drive.google.com/file/d/1DG-GgNwjYZfNuzGi1RcHKIijPtYj5qfa/view"
    );

    const copyButtons = screen.getAllByRole("button", {
      name: /divyanshusoni061@gmail\.com/i,
    });
    fireEvent.click(copyButtons[0]);
    expect(writeText).toHaveBeenCalledWith("divyanshusoni061@gmail.com");
    expect((await screen.findAllByText(/copied email!/i)).length).toBeGreaterThanOrEqual(1);
  });

  test("renders profile header and toggles SkillsPopover with Esc and outside click dismissal", async () => {
    await renderAppAndFlush();

    const header = document.querySelector("header");
    expect(within(header).getByRole("link", { name: /divyanshu soni/i })).toHaveAttribute(
      "href",
      "/"
    );
    expect(within(header).getByRole("heading", { name: /divyanshu soni/i })).toBeInTheDocument();
    expect(within(header).getByText(/rajasthan, india/i)).toBeInTheDocument();

    const seeMoreBtn = within(header).getByRole("button", { name: /see more/i });
    fireEvent.click(seeMoreBtn);

    const matrix = screen.getByRole("region", { name: /technical skills matrix/i });
    expect(within(matrix).getByText(/recently added/i)).toBeInTheDocument();
    expect(within(matrix).getByText("MCP")).toBeInTheDocument();
    expect(within(matrix).getByText("Backend & APIs")).toBeInTheDocument();

    // Close via Escape
    fireEvent.keyDown(document, { key: "Escape" });
    expect(
      screen.queryByRole("region", { name: /technical skills matrix/i })
    ).not.toBeInTheDocument();

    // Re-open and close via outside pointerdown
    fireEvent.click(within(header).getByRole("button", { name: /see more/i }));
    expect(
      screen.getByRole("region", { name: /technical skills matrix/i })
    ).toBeInTheDocument();
    fireEvent.pointerDown(document.body);
    expect(
      screen.queryByRole("region", { name: /technical skills matrix/i })
    ).not.toBeInTheDocument();
  });

  test("switches Live Work project tabs including MCP, desktop + See more, and conditional System Architecture", async () => {
    await renderAppAndFlush();

    expect(screen.getByRole("tab", { name: /live work/i })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(screen.getByRole("tab", { name: /youtube clipper/i })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(screen.getByText(/system architecture/i)).toBeInTheDocument();

    // Switch to paired MCP tab
    fireEvent.click(screen.getByRole("tab", { name: /^mcp$/i }));
    expect(screen.getByRole("tab", { name: /^mcp$/i })).toHaveAttribute(
      "aria-selected",
      "true"
    );

    const mcpOverview = screen.getByRole("region", {
      name: /yt vidclipper mcp server overview/i,
    });
    expect(within(mcpOverview).getByRole("link", { name: /code/i })).toHaveAttribute(
      "href",
      "https://github.com/divyanshusoni21/yt-vidclipper-mcp"
    );
    expect(screen.queryByText(/system architecture/i)).not.toBeInTheDocument();

    // Switch to DailyStockHunt and WhatsApp BSP
    fireEvent.click(screen.getByRole("tab", { name: /dailystockhunt/i }));
    expect(
      screen.getByRole("region", { name: /dailystockhunt overview/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/system architecture/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /whatsapp bsp/i }));
    expect(
      screen.getByRole("region", { name: /whatsapp bsp \+ crm overview/i })
    ).toBeInTheDocument();

    // Open desktop "+ See more" menu inside main and select InboxFortify (empty architectureFlow)
    const main = screen.getByRole("main");
    const moreMenuBtn = within(main).getByRole("button", { name: /see more/i });
    fireEvent.click(moreMenuBtn);
    const menu = screen.getByRole("menu", { name: /additional production projects/i });
    fireEvent.click(within(menu).getByRole("menuitem", { name: /inboxfortify/i }));

    expect(
      screen.getByRole("region", { name: /inboxfortify overview/i })
    ).toBeInTheDocument();
    expect(screen.queryByText(/system architecture/i)).not.toBeInTheDocument();
  });

  test("switches Journey Till Now tabs and exposes Relish Development Solutions website", async () => {
    await renderAppAndFlush();

    fireEvent.click(screen.getByRole("tab", { name: /journey till now/i }));
    expect(
      screen.getByRole("tab", { name: /contract \(dailystockhunt\)/i })
    ).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("link", { name: /live product/i })).toHaveAttribute(
      "href",
      "https://dailystockhunt.com/"
    );

    const relishTab = screen.getByRole("tab", {
      name: /relish development solutions/i,
    });
    fireEvent.click(relishTab);
    expect(relishTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("link", { name: /official website/i })).toHaveAttribute(
      "href",
      "https://relishdevelopers.com/"
    );
  });

  test("clicking Blogs tab updates URL to /blogs, supports error retry, and returning to Live Work restores /", async () => {
    let blogAttempts = 0;
    global.fetch = jest.fn((url) => {
      if (typeof url === "string" && url.includes("/api/portfolio/videos")) {
        return Promise.resolve({
          ok: true,
          json: async () => SAMPLE_VIDEOS_LIST,
        });
      }
      blogAttempts += 1;
      if (blogAttempts === 1) {
        return Promise.reject(new Error("Server unreachable"));
      }
      return Promise.resolve({
        ok: true,
        json: async () => SAMPLE_BLOG_LIST,
      });
    });

    await renderAppAndFlush();
    expect(window.location.pathname).toBe("/");

    fireEvent.click(screen.getByRole("tab", { name: /^blogs$/i }));
    expect(window.location.pathname).toBe("/blogs");
    expect(screen.getByRole("tab", { name: /^blogs$/i })).toHaveAttribute(
      "aria-selected",
      "true"
    );

    expect(
      await screen.findByText(/could not load engineering articles/i)
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /retry/i }));

    expect(
      await screen.findByRole("heading", { name: /simple shortcuts & setup tweaks/i })
    ).toBeInTheDocument();
    await waitFor(() => expect(blogAttempts).toBe(2));

    fireEvent.click(screen.getByRole("tab", { name: /live work/i }));
    expect(window.location.pathname).toBe("/");
    expect(screen.getByRole("tab", { name: /live work/i })).toHaveAttribute(
      "aria-selected",
      "true"
    );
  });

  test("opens BlogsTab directly at /blogs and renders blog detail at /blogs/:slug", async () => {
    const expectedBase = getApiBaseUrl();

    window.history.pushState({}, "", "/blogs");
    render(<App />);

    expect(screen.getByRole("tab", { name: /^blogs$/i })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(
      await screen.findByRole("heading", { name: /simple shortcuts & setup tweaks/i })
    ).toBeInTheDocument();
    expect(global.fetch).toHaveBeenCalledWith(`${expectedBase}/api/portfolio/blogs`);
    expect(screen.getByText(/3 min read/i)).toBeInTheDocument();

    global.fetch = jest.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...SAMPLE_BLOG_LIST.results[0],
        summary: "",
        content:
          "Intro paragraph.\r\n\r\n## **Terminal, Keyboard & Mouse Tweaks**\r\n\r\n### **1\\. Shorten long terminal commands with Aliases**\r\n\r\n* **How to use it:** Add `alias gs=\"git status\"`\r\n\r\n![duplicate_code](http://127.0.0.1:8000/media/portfolio/blogs/media/Video_showing_copy_line_down.mp4)",
      }),
    });

    window.history.pushState(
      {},
      "",
      "/blogs/simple-shortcuts-that-save-me-hours-of-coding-every-week"
    );
    render(<App />);

    expect(
      await screen.findByRole("heading", {
        name: /terminal, keyboard & mouse tweaks/i,
      })
    ).toBeInTheDocument();
    expect(global.fetch).toHaveBeenCalledWith(
      `${expectedBase}/api/portfolio/blogs/simple-shortcuts-that-save-me-hours-of-coding-every-week/`
    );
    expect(
      screen.getByRole("heading", {
        name: /1\. shorten long terminal commands with aliases/i,
      })
    ).toBeInTheDocument();
    expect(document.querySelector("video")).not.toBeNull();

    // Detail page uses ProfileHeader with clickable home link
    const detailHeader = document.querySelector("header");
    const homeProfileLink = within(detailHeader).getByRole("link", {
      name: /divyanshu soni/i,
    });
    expect(homeProfileLink).toHaveAttribute("href", "/");
    expect(within(detailHeader).getByText(/rajasthan, india/i)).toBeInTheDocument();
    fireEvent.click(homeProfileLink);
    expect(window.location.pathname).toBe("/");
  });

  test("getApiBaseUrl handles unset REACT_APP_API_BASE_URL safely", () => {
    delete process.env.REACT_APP_API_BASE_URL;
    expect(getApiBaseUrl()).toBe("");
    process.env.REACT_APP_API_BASE_URL = "https://api.example.com///";
    expect(getApiBaseUrl()).toBe("https://api.example.com");
  });
});
