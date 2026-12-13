const scraper = require('./app/scrape')
const axios = require('axios');
const broadcastUrl = ''


function getBatteryReport() {
    return scraper.generateBatteryReport(
        'powercfg batteryreport output "public/battery-report.html" duration 5'
    )
        .catch(error => console.log('error', error))
        .then(_ => scraper.getHtmlFromFile('public/battery-report.html'))
        .catch(error => console.log(error))
        .then(html => scraper.scrape(html))
        .catch(error => console.log(error))
}

function getUpdates(url) {
    return axios.get(url)
}

getBatteryReport()
    .then(data => scraper.writeDataToFile(JSON.stringify(data, null, 4), 'public/output.json'))
    .catch(error => console.log(error))
    .then(_ => console.log('Done!'))

if (broadcastUrl) {
    getUpdates(broadcastUrl)
        .then(response => scraper.writeDataToFile(JSON.stringify(response.data, null, 4), 'public/update.json'))
        .catch(error => console.log(error))
        .then(_ => console.log('Done!'))
}
