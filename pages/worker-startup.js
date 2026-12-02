if (window.crossOriginIsolated || navigator.serviceWorker.controller) {
    displayFailureNotice(missing.join('\n'));
} else {
    setStatusMode('progress');
    navigator.serviceWorker.register(GODOT_CONFIG.serviceWorker).then((registration) => {
        const worker = registration.active || registration.waiting || registration.installing;
        const failure = '网页资源准备失败，请刷新重试。';
        if (!worker) throw new Error(failure);

        function onStateChange() {
            if (worker.state === 'activated') {
                worker.removeEventListener('statechange', onStateChange);
                window.location.reload();
            } else if (worker.state === 'redundant') {
                worker.removeEventListener('statechange', onStateChange);
                displayFailureNotice(failure);
            }
        }
        worker.addEventListener('statechange', onStateChange);
        onStateChange();
    }).catch(displayFailureNotice);
}
