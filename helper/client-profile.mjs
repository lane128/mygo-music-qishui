// Match the native signer to the desktop client protocol on each supported OS.
// Linux has no official signer or client identity yet: signed requests still
// fail at the signer, but keeping the desktop profile makes the shared request
// path testable and leaves the failure to the missing component.
// This module is also bundled into MyGO's sandbox; it has no Node dependencies.
import { error } from './protocol.mjs'

export function signedClient(platform = 'darwin') {
  if (platform === 'windows' || platform === 'win32') return { device_platform: 'windows', device_type: 'Windows', os_version: 'Windows 10' }
  if (platform === 'darwin' || platform === 'linux') return { device_platform: 'mac', device_type: 'Mac', os_version: 'darwin' }
  throw error('setup')
}
