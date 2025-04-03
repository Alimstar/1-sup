
import { z } from "zod";
import { Machine } from '@/db/types';

export const machineFormSchema = z.object({
  name: z.string().min(2, { message: "The name must contain at least 2 characters" }),
  ip: z.string().refine(
    (ip) => {
      const ipPattern = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
      if (!ipPattern.test(ip)) return false;
      return ip.split('.').map(Number).every(octet => octet >= 0 && octet <= 255);
    },
    { message: "Please enter a valid IP address (format: x.x.x.x)" }
  ),
  type: z.enum(["server", "network", "endpoint", "security"]),
  location: z.string().min(2, { message: "The location must contain at least 2 characters" }),
  supervised: z.boolean(),
  macAddress: z.string().optional().refine(
    (mac) => {
      if (!mac) return true;
      return /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/.test(mac);
    },
    { message: "Invalid MAC address (format: XX:XX:XX:XX:XX:XX)" }
  ),
  snmpCommunity: z.string().optional(),
  snmpVersion: z.enum(["1", "2c", "3"]).optional(),
  description: z.string().max(500).optional(),
});

export type MachineFormValues = z.infer<typeof machineFormSchema>;

export const emptyMachine: Machine = {
  id: '',
  name: '',
  ip: '',
  type: 'server',
  location: '',
  supervised: true,
  addedBy: 'admin1',
  addedDate: new Date(),
};
