// Harbor catalog: plans, credit packs, feature flags, tracks, featured collection.
export const plans = [{"id":"free","label":"Free","cents":0,"features":["Professional profile","Connect with your network","Job alerts"]},{"id":"plus","label":"Career","cents":900,"features":["InMail messages","Who viewed you","Open profile"]},{"id":"studio","label":"Business","cents":1900,"features":["Talent insights","Team accounts","Recruiter tools"]}];

export const creditPacks = [{"id":"credits25","credits":25,"cents":300},{"id":"credits100","credits":100,"cents":900},{"id":"credits250","credits":250,"cents":1900}];

export const features = [{"id":"offlineMode","name":"Offline library","description":"Save content for offline access.","plan":"plus"},{"id":"highResolution","name":"High-resolution uploads","description":"Publish media up to 1,800 pixels on the longest edge.","plan":"studio"}];

const T = [
  { id: 'afterglow', title: "Deep Work", artist: "The Focus Collective", album: "Office Hours", length: 52, credits: 0, artwork: 'dawn' },
  { id: 'night-transit', title: "Networking", artist: "Smooth Operator", album: "Office Hours", length: 55, credits: 0, artwork: 'night' },
  { id: 'glass-horizon', title: "Q4 Energy", artist: "Boardroom", album: "Quarterly", length: 57, credits: 0, artwork: 'ridge' },
  { id: 't04', title: "Deep Work (Slowed)", artist: "The Focus Collective", album: "Office Hours", length: 48, credits: 0, artwork: 'lake' },
  { id: 't05', title: "Networking (Live)", artist: "Smooth Operator", album: "Office Hours", length: 50, credits: 0, artwork: 'shore' },
  { id: 't06', title: "Q4 Energy (Remix)", artist: "Boardroom", album: "Quarterly", length: 46, credits: 0, artwork: 'banner' },
  { id: 't07', title: 'After Hours', artist: "The Focus Collective", album: "Office Hours", length: 53, credits: 0, artwork: 'dawn' },
  { id: 't08', title: 'Late Nights', artist: "Smooth Operator", album: "Office Hours", length: 49, credits: 0, artwork: 'night' },
  { id: 't09', title: 'Daydream', artist: "Boardroom", album: "Quarterly", length: 51, credits: 0, artwork: 'ridge' },
  { id: 't10', title: 'Slow Motion', artist: "The Focus Collective", album: "Office Hours", length: 47, credits: 0, artwork: 'lake' },
  { id: 'p1', title: "Networking — Extended", artist: "Smooth Operator", album: "Office Hours", length: 62, credits: 10, artwork: 'shore' },
  { id: 'p2', title: "Q4 Energy — Deluxe Mix", artist: "Boardroom", album: "Quarterly", length: 58, credits: 10, artwork: 'ridge' }
];

export const tracks = T;

export const videos = null;

export const collection = [
  { id: 'lake', title: "Team offsite", place: "Company news", alt: "A team collaborating in an office" },
  { id: 'shore', title: "New HQ", place: "Company news", alt: "A modern office interior" },
  { id: 'ridge', title: "Summit 2026", place: "Company news", alt: "A conference hall" }
];

export function eligible(plan, minimum) {
  const rank = plans.findIndex(item => item.id === plan);
  const required = plans.findIndex(item => item.id === minimum);
  return rank !== -1 && required !== -1 && rank >= required;
}

export function canPlay(account, track) {
  return track.credits === 0 || eligible(account?.plan, 'plus') || Boolean(account?.unlocked?.includes(track.id));
}
