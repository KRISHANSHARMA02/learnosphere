
import fs from "fs";
import path from "path";

import { getAllBlogs } from "@/src/lib/actions/blogs";
import { getStateBoardSlug } from "./api/boards/[slug]/route";

import {
  getSamplePapersSlug,
  getSamplePapersPDFSlug,
  getIcseSamplePapersSlug,
} from "@/src/lib/actions/sample_papers_data_fetch";

import { getHomeTuitionSlugs } from "@/src/lib/actions/home_tuition";

// Escape XML entities
function escapeXml(unsafe) {
  return String(unsafe).replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
      default:
        return c;
    }
  });
}

export default async function sitemap() {
  const baseUrl = "https://learnosphere.in";
  const appDir = path.join(process.cwd(), "app");

  const staticRoutes = [];

  // Routes excluded from sitemap
  const excludedRoutes = new Set([
    "/SearchResult",
    "/home-tuition/CityPageClient",
    "/pages/payment/paymentclient",
    "/privacy-policy/privacy_policy_embed",
    "/r/route",
    "/test-series/instructions",
    "/test-series/live",
    "/unsubscribe",
    "/Blogs/RecentBlogs/recentBlogsCards",
    "/Courses/coursesCards",
  ]);

  const normalizeRoute = (route) => {
    return route.replace(/\/+/g, "/").replace(/\/$/, "") || "/";
  };

  const excludedFolders = [
    "api",
    "actions",
    "userdashboard",
    "teacherdashboard",
    "studentform",
    "signin",
    "mobileappviewcourses",
    "forgot-password-students",
    "forgot-password-teachers",
    "reset-password-student",
    "reset-password-teachers",
    "authcallback",
  ];

  const excludedFiles = [
    "layout.js",
    "not-found.js",
    "error.js",
    "sitemap.js",
    "robots.js",
  ];

  function walkDir(dir, routePrefix = "") {
    const files = fs.readdirSync(dir);

    files.forEach((file) => {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);

      // Skip excluded folders
      if (stat.isDirectory()) {
        if (excludedFolders.includes(file.toLowerCase())) return;

        // Skip dynamic folders
        if (file.startsWith("[") && file.endsWith("]")) return;

        walkDir(fullPath, `${routePrefix}/${file}`);
      } else if (stat.isFile() && file.endsWith(".js")) {
        // Skip excluded files
        if (excludedFiles.includes(file.toLowerCase())) return;

        // Skip dynamic route files
        if (file.startsWith("[") && file.endsWith("].js")) return;

        let route = routePrefix;

        if (file !== "page.js") {
          route += `/${file.replace(".js", "")}`;
        }

        route = normalizeRoute(route);

        // Skip manually excluded routes
        if (excludedRoutes.has(route)) {
          console.log(`Excluded from sitemap: ${route}`);
          return;
        }

        staticRoutes.push({
          url: escapeXml(`${baseUrl}${route}`),
          lastModified: new Date(),
          changefreq: "daily",
          priority: route === "/" ? 1 : 0.8,
        });
      }
    });
  }

  walkDir(appDir);

  // Dynamic blogs
  let blogs = [];

  try {
    blogs = await getAllBlogs();
  } catch (err) {
    console.error("Error fetching blogs for sitemap:", err);
  }

  const blogsRoutes = blogs.map((blog) => ({
    url: `${baseUrl}/Blog/${encodeURIComponent(blog.slug)}`,
    priority: 0.7,
    lastModified: new Date(),
  }));

  // Dynamic sample papers
  const samplePapersRoutes = [];

  try {
    const samplePapers = await getSamplePapersSlug();

    samplePapersRoutes.push(
      ...samplePapers.map((slug) => ({
        url: `${baseUrl}/CBSE-Sample-Papers/${slug}`,
        priority: 0.7,
        lastModified: new Date(),
      }))
    );
  } catch (err) {
    console.error("Error fetching sample papers for sitemap:", err);
  }

  // Dynamic sample paper PDFs
  const samplePapersPDFRoutes = [];

  try {
    const samplePapersPDF = await getSamplePapersPDFSlug();

    samplePapersPDFRoutes.push(
      ...samplePapersPDF.map((data) => ({
        url: `${baseUrl}/CBSE-Sample-Question-Paper/${data.slug}`,
        priority: 0.7,
        lastModified: new Date(),
      }))
    );
  } catch (err) {
    console.error("Error fetching sample papers PDF for sitemap:", err);
  }

  // Dynamic ICSE sample papers
  const IcseSamplePapersRoutes = [];

  try {
    const icseSamplePapers = await getIcseSamplePapersSlug();

    IcseSamplePapersRoutes.push(
      ...icseSamplePapers.map((data) => ({
        url: `${baseUrl}/icse-sample-papers/${data.slug}`,
        priority: 0.7,
        lastModified: new Date(),
      }))
    );
  } catch (error) {
    console.error("Error fetching ICSE sample papers for sitemap:", error);
  }

  // Dynamic state board routes
  const StateBoardRoutes = [];

  try {
    const stateBoards = getStateBoardSlug();

    StateBoardRoutes.push(
      ...stateBoards.map((slug) => ({
        url: `${baseUrl}/State_Board/${slug}`,
        priority: 0.7,
        lastModified: new Date(),
      }))
    );
  } catch (error) {
    console.error("Error fetching state board slugs:", error);
  }

  // Dynamic home tuition routes
  const homeTuitionRoutes = [];

  try {
    const homeTuitionSlugs = await getHomeTuitionSlugs();

    homeTuitionRoutes.push(
      ...homeTuitionSlugs
        .filter((slug) => slug && typeof slug === "string")
        .map((slug) => ({
          url: `${baseUrl}/home-tuition/${encodeURIComponent(slug)}`,
          priority: 0.7,
          lastModified: new Date(),
        }))
    );
  } catch (err) {
    console.error("Error fetching home tuition slugs for sitemap:", err);
  }

  return [
    ...staticRoutes,
    ...blogsRoutes,
    ...samplePapersRoutes,
    ...samplePapersPDFRoutes,
    ...IcseSamplePapersRoutes,
    ...StateBoardRoutes,
    ...homeTuitionRoutes,
  ];
}
