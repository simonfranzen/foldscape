// Where each curiosity actually lives in the world: industry uses, natural
// phenomena, everyday-life appearances, current research. Three to five
// concrete entries per topic: accurate, no marketing claims.
// The texts live in lib/i18n/applications.<locale>.ts.

import type { TopicId } from "./topics";

export interface Application {
  domain: string; // short tag, e.g. "Audio compression"
  description: string; // one or two sentences with concrete reference
}

export type TopicApplications = Partial<Record<TopicId, Application[]>>;
