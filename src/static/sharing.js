export function addActivitySharing(activityCard, name) {
  const activityUrl = new URL(window.location.pathname, window.location.origin);
  activityUrl.searchParams.set("activity", name);
  const text = `Join me for ${name} at Mergington High School!`;
  const destinations = [
    ["WhatsApp", "https://wa.me/", { text: `${text} ${activityUrl.href}` }],
    ["Facebook", "https://www.facebook.com/sharer/sharer.php", { u: activityUrl.href }],
    ["X", "https://twitter.com/intent/tweet", { text, url: activityUrl.href }],
  ];

  const sharing = document.createElement("div");
  sharing.className = "activity-sharing";
  sharing.setAttribute("role", "group");
  sharing.setAttribute("aria-label", `Share ${name}`);

  const label = document.createElement("span");
  label.className = "sharing-label";
  label.textContent = "Share with friends:";
  sharing.appendChild(label);

  destinations.forEach(([platform, destination, parameters]) => {
    const link = document.createElement("a");
    const url = new URL(destination);
    url.search = new URLSearchParams(parameters).toString();
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "share-control";
    link.textContent = platform;
    link.setAttribute("aria-label", `Share ${name} on ${platform} (opens in a new tab)`);
    sharing.appendChild(link);
  });

  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.className = "share-control";
  copyButton.textContent = "Copy link";
  copyButton.setAttribute("aria-label", `Copy link to ${name}`);
  sharing.appendChild(copyButton);

  const manualLink = document.createElement("input");
  manualLink.type = "text";
  manualLink.readOnly = true;
  manualLink.value = activityUrl.href;
  manualLink.className = "sharing-link hidden";
  manualLink.setAttribute("aria-label", `Link to ${name}`);
  sharing.appendChild(manualLink);

  const status = document.createElement("p");
  status.className = "sharing-status";
  status.setAttribute("role", "status");
  sharing.appendChild(status);

  copyButton.addEventListener("click", async () => {
    if (!navigator.clipboard?.writeText) {
      showManualLink();
      return;
    }

    try {
      await navigator.clipboard.writeText(activityUrl.href);
      manualLink.classList.add("hidden");
      status.textContent = "Link copied!";
    } catch (error) {
      console.error("Could not copy activity link:", error);
      showManualLink();
    }
  });

  function showManualLink() {
    status.textContent = "Couldn't copy automatically. Select and copy the link.";
    manualLink.classList.remove("hidden");
    manualLink.focus();
    manualLink.select();
  }

  activityCard.appendChild(sharing);
}
