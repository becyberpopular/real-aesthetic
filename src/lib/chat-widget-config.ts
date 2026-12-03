/**
 * Chat widget configuration.
 *
 * Values come from the integration picker (request_integration). All five are
 * required. Do not derive hosts, substitute the loader script, or write
 * placeholder config.
 */
export const chatWidgetConfig = {
  chatWidgetId: "6b119b0220550a55dd4d606b",
  locationId: "C35vb8Kg3NjW17kR4NYE",
  coreUrl: "https://widgets.leadconnectorhq.com/chat-widget-core/core.esm.js",
  marketplaceUrl: "https://services.leadconnectorhq.com",
  source: "ai-studio-native",
  chatType: "liveChat" as const,
};

/**
 * Cache the dynamic import of the chat core ES module. It is not an npm
 * dependency — load it at runtime after first paint.
 */
let corePromise: Promise<any> | null = null;
export const loadChatCore = (url: string) => (corePromise ??= import(/* @vite-ignore */ url));
