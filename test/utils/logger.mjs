/** Minimal step logger: `[12:34:56.789] Login as 1@test.com`. */
const time = () => new Date().toISOString().slice(11, 23)

const logger = {
  log: (message) => console.log(`[${time()}] ${message}`),
}

export default logger