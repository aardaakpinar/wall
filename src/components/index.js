// Built-in components. To add your own: create a folder here and list it below.
import { registerComponent } from "../core/component.js";
import hero from "./hero/hero.js";
import image from "./image/image.js";
import links from "./links/links.js";
import projects from "./projects/projects.js";
import title from "./title/title.js";
import blog from "./blog/blog.js";
import github from "./github/github.js";
import timeline from "./timeline/timeline.js";
import gallery from "./gallery/gallery.js";
import video from "./video/video.js";
import contact from "./contact/contact.js";
import stats from "./stats/stats.js";

[hero, image, links, projects, title, blog, github, timeline, gallery, video, contact, stats].forEach(registerComponent);
