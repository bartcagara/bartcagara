/**
 * While a new version is going live, a page can ask for a script or stylesheet
 * that isn't there yet (404). The page then reloads itself, once.
 *
 * "Once" is read from how the page was opened: after a reload the browser
 * reports `reload`, so a file that is still missing can't start a loop, and
 * nothing is stored on the visitor's device. Offline, a reload would swap a
 * readable page for the browser's error page, so it stays put.
 */
export function reloadOnce(): void {
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (navigator.onLine && entry && entry.type !== "reload") window.location.reload();
}

/**
 * The same rule, inline in <head>, so it works even when the file that failed
 * is React's own. Browsers hold an inline script back until the stylesheets
 * above it have settled, so it first looks for failures it was too late to hear.
 */
export const RELOAD_ON_MISSING_FILE = `(function(){
var base=location.origin+"/_next/static/";
function ours(u){return !!u&&u.indexOf(base)===0}
function go(){var n=performance.getEntriesByType("navigation")[0];if(navigator.onLine&&n&&n.type!=="reload")location.reload()}
addEventListener("error",function(e){var t=e.target;if(t&&(t.tagName==="SCRIPT"&&ours(t.src)||t.tagName==="LINK"&&t.rel==="stylesheet"&&ours(t.href)))go()},true);
var missed=performance.getEntriesByType("resource").some(function(r){return ours(r.name)&&r.responseStatus>=400});
document.querySelectorAll('link[rel="stylesheet"]').forEach(function(l){if(ours(l.href)&&!l.sheet)missed=true});
if(missed)go();
})()`;
