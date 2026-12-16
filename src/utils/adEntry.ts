// Did this visit start with a click on a Google ad? Evaluated once per full page load, so the
// answer survives ClientRouter navigations without storing anything on the visitor's device.
const entry = new URL(location.href);
const fromAd = ['gclid', 'gbraid', 'wbraid'].some((param) => entry.searchParams.has(param));

/** Path of the page the ad click landed on, or null for visits that did not come from an ad. */
export const adEntryPage = fromAd ? entry.pathname : null;
