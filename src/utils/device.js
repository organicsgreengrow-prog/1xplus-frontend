import { machineIdSync } from "node-machine-id";

export const getDeviceInfo = () => {

  const deviceId =
    machineIdSync();

  const deviceName =
    navigator.userAgent;

  return {
    deviceId,
    deviceName,
  };

};