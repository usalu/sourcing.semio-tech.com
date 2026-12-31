if ("serviceWorker" in navigator) {
  performance.setResourceTimingBufferSize(5000);
  navigator.serviceWorker.register("/service-worker.js").catch(() => undefined);
  navigator.serviceWorker.ready.then(registration => {
    const report = urls => registration.active.postMessage({ type: "semio:loaded", urls });
    registration.active.postMessage({ type: "semio:loaded", urls: [location.href], documentUrl: location.href });
    new PerformanceObserver(list => {
      const urls = list.getEntries().map(entry => entry.name).filter(name => name.startsWith(location.origin + "/"));
      if (urls.length) report(urls);
    }).observe({ type: "resource", buffered: true });
    for (const seconds of [3, 10, 30, 90]) setTimeout(report, seconds * 1000, []);
  });
}
