// Rejestracja Service Workera
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("/sw.js")
    .then(() => {
      console.log("Service Worker zarejestrowany!");
    })
    .catch((error) => {
      console.error("Rejestracja Service Workera nie powiodła się:", error);
    });
}
