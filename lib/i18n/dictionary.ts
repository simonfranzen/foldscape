import type { AtlasDict } from "./atlas";
import type { StoriesDict } from "./stories";
import type { TopicApplications } from "../topicApplications";

// The large texts of one locale. Each providers/<locale>.tsx bundles its own,
// so a page downloads one language instead of eight.
export interface Dictionary {
  a: AtlasDict;
  s: StoriesDict;
  applications: TopicApplications;
}
