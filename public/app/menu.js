function getMenuTemplate(server) {
    return [
        // { role: 'fileMenu' }
        {
            label: 'File',
            submenu: [
                {
                    label: 'Main Repository',
                    click: async () => {
                        await server.openLink('https://github.com/Bhashita439/powir')
                    }
                },{
                    label: 'Author',
                    click: async () => {
                        server.showAuthorPage()
                    }
                },
                { type: 'separator' },
                { role: 'quit' }
            ]
        },
        // { role: 'editMenu' }
        {
            label: 'Actions',
            submenu: [
                {
                    label: 'Export JSON',
                    click: async () => {
                        server.exportJSONData()
                    }
                },
                {
                    label: 'Export PDF',
                    click: async () => {
                        server.exportPDFReport()
                    }
                },
                { type: 'separator' },
                {
                    label: 'Display Original Report',
                    click: async () => {
                        server.showOriginalReport()
                    }
                },
            ]
        },
        {
            label: 'View',
            submenu: [
                { role: 'resetzoom' },
                { role: 'zoomin' },
                { role: 'zoomout' },
                { type: 'separator' },
                { role: 'togglefullscreen' }
            ]
        },
        {
            label: 'Tools',
            submenu: [
                { role: 'reload' },
                { role: 'forcereload' },
                { role: 'toggledevtools' },
            ]
        },
        {
            role: 'help',
            submenu: [
                {
                    label: 'Issues/Bugs',
                    click: async () => {
                        await server.openLink('https://github.com/Bhashita439/powir/issues')
                    }
                },{
                    label: 'Repository',
                    click: async () => {
                        await server.openLink('https://github.com/Bhashita439/powir')
                    }
                },{
                    label: 'Feedback/Enquiry',
                    click: async () => {
                        await server.openLink('mailto:bhashitanalluri1438@gmail.com')
                    }
                }
            ]
        }
    ]
}

module.exports = {
    getMenuTemplate
}
