import { killPortProcess } from 'kill-port-process'

const frontendPorts = [3000, 4000, 5000, 5100, 5200, 5300]
const apiPort = process.env.API_PORT ?? '9000'

if (!/^\d+$/.test(apiPort) || Number(apiPort) < 1 || Number(apiPort) > 65535) {
  throw new Error('API_PORT deve ser uma porta entre 1 e 65535.')
}
if (frontendPorts.includes(Number(apiPort))) {
  throw new Error(`API_PORT deve ser diferente das portas dos frontends (${frontendPorts.join(', ')}).`)
}

const ports = [...frontendPorts, Number(apiPort)]
console.log(`Liberando as portas de desenvolvimento: ${ports.join(', ')}`)
try {
  await killPortProcess(ports)
} catch (error) {
  // A biblioteca também sinaliza as portas que já estavam livres.
  if (!/^No process found listening on ports? [\d, ]+$/.test(error.message)) {
    throw error
  }
}
