
const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://lojaebac.ebaconline.art.br",
    viewportWidth: 1280,
    viewportHeight: 720,
    chromeWebSecurity: false
  }
})
