const defaults = {
  theme: "light",
  lang: "en",
  notification: { email: true, sms: false },
  layout: { sidebar: true, view: "grid" },
};
const userSettings = {
  theme: "dark",
  lang: "en",
  notification: { sms: true },
  layout: { view: "list" },
};
const mergedSettings = {
  ...defaults,
  ...userSettings,
  notification: { ...defaults.notification, ...userSettings.notification },
  layout: { ...defaults.layout, ...userSettings.layout },
};
console.log("Merged settings", mergedSettings);
console.log("Defaults Settings", defaults);
console.log("User Settings", userSettings);
