// Topics to link from an explorer: the curated neighbours plus the next two
// topics of the same category, wrapping around. Some topics have one curated
// edge or none (Collatz); the ring guarantees that every explorer is linked
// from at least two others.

import { TOPICS, type TopicId } from "./topics";
import { TOPIC_NEIGHBORS } from "./topicEdges";

export function relatedTopics(id: TopicId): TopicId[] {
  const category = TOPICS.find((t) => t.id === id)?.category;
  const peers = TOPICS.filter((t) => t.category === category).map((t) => t.id);
  const at = peers.indexOf(id);
  const next = [...peers.slice(at + 1), ...peers.slice(0, at)].slice(0, 2);
  return [...new Set([...(TOPIC_NEIGHBORS[id] ?? []), ...next])];
}
