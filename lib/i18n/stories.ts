// Shape of the shared long-form stories; the texts live in stories.<locale>.ts.

export interface StoryPage {
  pretitle: string;
  title: string;
  tagline: string;
  intro: string;
  ctaInteractive: string;
  sections: Array<{
    pretitle: string;
    title: string;
    body: string;
  }>;
}

export interface StoriesDict {
  sectionLabels: Record<string, string>;
  // Only pages without an inline RICH_STORY of their own.
  pages: {
    mandelbrot: StoryPage;
    life: StoryPage;
    nand: StoryPage;
    iota: StoryPage;
    rule110: StoryPage;
    logistic: StoryPage;
    lorenz: StoryPage;
    fourier: StoryPage;
    godel: StoryPage;
    halting: StoryPage;
    pvsnp: StoryPage;
    rsa: StoryPage;
    mobius: StoryPage;
    eulerchar: StoryPage;
    konigsberg: StoryPage;
    fourcolor: StoryPage;
    smallworld: StoryPage;
  };
  // Localised section labels (used by the story pages themselves; the
  // topic-card "Story / Explorer" labels above already come from sectionLabels.
  storyLabels: {
    nowTryIt: string;
    readyToFly: string;
    yourTurn: string;
    stepIntoIt: string;
    buildWithOne: string;
  };
}
