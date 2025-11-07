// Aktywacja alertów (Bootstrap automatycznie obsługuje zamykanie)
// Można dodać własny komunikat po zamknięciu:
document.addEventListener('closed.bs.alert', function (event) {
    console.log('Alert został zamknięty.');
  });
  