import { ProxyAgent, setGlobalDispatcher } from 'undici'

// Respect HTTPS_PROXY/HTTP_PROXY for outbound checks, same as most HTTP
// clients — Node's built-in fetch doesn't read these env vars on its own.
const proxyUrl = process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY || process.env.http_proxy

if (proxyUrl) {
  setGlobalDispatcher(new ProxyAgent(proxyUrl))
  console.log(`Outbound requests routed via proxy: ${proxyUrl}`)
}
