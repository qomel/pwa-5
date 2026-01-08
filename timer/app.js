// PRZYCISK ZEZWALAJĄCY NA POWIADOMIENIA
document
  .querySelector("#allow-notifications")
  .addEventListener("click", async () => {
    if (Notification.permission === "default") {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        alert("Powiadomienia włączone! 🎉");
      } else {
        alert("Nie włączono powiadomień");
      }
    } else if (Notification.permission === "granted") {
      alert("Powiadomienia już włączone ✅");
    } else {
      alert("Powiadomienia zablokowane w przeglądarce ❌");
    }
  });

document.querySelectorAll(".card").forEach((card) => {
  let interval = null;
  let running = false;

  const totalTime = parseInt(card.dataset.time);
  const timeEl = card.querySelector(".time");
  const statusEl = card.querySelector(".status");
  const riceName = card.querySelector("h3").innerText;

  card.addEventListener("click", () => {
    if (running) return;

    running = true;
    card.classList.add("running");
    statusEl.innerText = "Gotowanie...";

    // PROŚBA O ZGODĘ, jeśli default (nie blokuje timera)
    if (Notification.permission === "default") {
      Notification.requestPermission();
    }

    let remaining = totalTime;
    updateTime();

    interval = setInterval(() => {
      remaining--;
      updateTime();

      if (remaining <= 0) {
        clearInterval(interval);
        running = false;

        card.classList.remove("running");
        card.classList.add("finished");
        statusEl.innerText = "Gotowe 🍚";

        sendNotification(riceName);

        setTimeout(() => {
          card.classList.remove("finished");
          statusEl.innerText = "Gotowy do startu";
          remaining = totalTime;
          updateTime();
        }, 5000);
      }
    }, 1000);

    function updateTime() {
      const min = Math.floor(remaining / 60);
      const sec = remaining % 60;
      timeEl.innerText = `${String(min).padStart(2, "0")}:${String(
        sec
      ).padStart(2, "0")}`;
    }
  });
});

async function sendNotification(riceName) {
  if (Notification.permission !== "granted") return;

  const reg = await navigator.serviceWorker.ready;
  reg.showNotification("🍚 Ryż gotowy!", {
    body: `${riceName} jest ugotowany`,
    icon: "icons/icon-192.png",
    badge: "icons/icon-192.png",
    requireInteraction: true,
    vibrate: [200, 100, 200],
  });
}
