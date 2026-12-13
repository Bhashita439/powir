import config from "./config";

export function getReport(callbackFunction) {
    if (config.liteMode) {
        return import('./liteMode').then(module => module.getResource('output.json', callbackFunction))
    }
    return import('./mainMode').then(module => {
        module.sendElectronEvent('battery-report-ready', {status: true})
        module.getElectronEvent('battery-report', callbackFunction)
    })
}

export function getUpdates(callbackFunction) {
    if (config.liteMode) {
        return import('./liteMode').then(module => module.getResource('update.json', callbackFunction))
    }
    return Promise.resolve()
}

export function sendEvent(channel, data) {
    if (config.liteMode) {
        return
    }
    return import('./mainMode').then(module => module.sendElectronEvent(channel, data))
}
