import type rules from './rulesType';

const config: rules = {
  hate: {
    ruleNumber: 1,
    shortDesc: 'Hate',
    description: '**Hate has no home here.** No hate speech (e.g. slurs, gatekeeping). Don\'t share hateful media or images, even to criticize them.',
    extended: [],
    active: true,
  },
  nsfw: {
    ruleNumber: 2,
    shortDesc: 'NSFW/Age-restricted content',
    description:
      '**Keep things appropriate and safe.** This is a 13+ community. No NSFW, roleplaying, flirting, or partner-seeking. Be mindful of your internet safety.',
    extended: [],
    active: true,
  },
  disallowedtopics: {
    ruleNumber: 3,
    shortDesc: 'Disallowed topic or phrase',
    description:
      '**Avoid sensitive and controversial topics and discourse.** Avoid venting, politics, discussing substance use, controversial topics, phrases that target those with mental health challenges, links to X/Twitter, Meta, and TikTok, AI-generated content, and topics prohibited by Discord\'s Community Guidelines.',
    extended: [],
    active: true,
  },
  diy: {
    ruleNumber: 4,
    shortDesc: 'Advocating DIY Medical treatment or HRT',
    description:
      '**Do not discuss DIY medical treatment.** For legal reasons, we can\'t allow discussion of DIY medical treatment (e.g. HRT, binders). Refrain from seeking or providing specific medical advice.',
    extended: [],
    active: true,
  },
  harassment: {
    ruleNumber: 5,
    shortDesc: 'Harassment/Discrimination',
    description:
      '**Treat everyone with respect.** No discrimination or harassment. Assume good faith and don\'t assume malice based on your biases. Respect all good-faith identities.',
    extended: [],
    active: true,
  },
  plurality: {
    ruleNumber: 6,
    shortDesc: 'Disrespecting Plurality/Disallowed PK usage',
    description:
      '**Respect plural users. We operate on system accountability.** Users talking with [APP] beside their name are using PluralKit and are real users, not bots. PluralKit is only to be used as a mental health aid for plurality. Systems will be held responsible as a whole for moderation and must set a system tag to use PluralKit.',
    extended: [],
    active: true,
  },
  triggers: {
    ruleNumber: 7,
    shortDesc: 'Disrespecting triggers / Disregarding responsibility',
    description:
      '**Be mindful of triggers.** Respect others\' triggers. You can add trigger warnings like so: `TW trigger: ||content||` = TW trigger: ||content||. A list of common triggers is included in the details for this rule. Flashy media, excessively loud noises, and similar content must come with adequate warning, including in voice channels. Your triggers are also your responsibility to manage.',
    extended: [],
    active: true,
  },
  modding: {
    ruleNumber: 8,
    shortDesc: 'Mini Modding / Arguing with mods',
    description:
      '**Avoid mini-modding or arguing publicly.** Report rule violations and avoid taking matters into your own hands. If you disagree with a staff action, contact us privately rather than arguing publicly.',
    extended: [],
    active: true,
  },
  violence: {
    ruleNumber: 9,
    shortDesc: 'Unwilling to step back / de-escalate',
    description:
      '**Practice effective conflict resolution and de-escalation.** Avoid escalating disagreements to arguments. Avoid letting conversations become personal or heated. Don\'t assume bad faith and report hateful rhetoric instead of arguing.',
    extended: [],
    active: true,
  },
  spam: {
    ruleNumber: 10,
    shortDesc: 'Spam/Self promotion',
    description:
      '**No spam or self-promotion.** Do not promote server invites, advertise, or solicit, including in DMs. Contact us to request a partnership or an exemption.',
    extended: [],
    active: true,
  },
  offtopic: {
    ruleNumber: 11,
    shortDesc: 'Not on topic',
    description:
      '**Stay on-topic and only post selfies in the selfies channel.** Avoid conversing in media-sharing channels. Respect the audience of clubhouse channels. Selfies are only permitted in ⁠selfies (access is granted upon meeting server activity requirements)',
    extended: [],
    active: true,
  },
  nonenglish: {
    ruleNumber: 12,
    shortDesc: 'Non-English conversations',
    description:
      '**English only, and keep things accessible.** Short phrases, jokes, and references in other languages are fine, but keep conversations in English. A list of language threads is provided in the details for this rule as an exception. Using symbols that look like letters to spell is not allowed, including in display names.',
    extended: [],
    active: true,
  },
  other: {
    ruleNumber: 13,
    shortDesc: 'Other',
    description:
      'This is a catch-all rule to allow moderators to moderate actions which otherwise wouldn\'t be contained in any rule. Moderators reserve the right to moderate users who are not breaking any stated rules but are otherwise disrupting the safe space. Such actions will be reviewed by other staff, but if you want to appeal a bad moderation decision please also open a ticket',
    extended: [],
    active: true,
    extraCategories: ['rule-other'],
  },
};

export default config;
