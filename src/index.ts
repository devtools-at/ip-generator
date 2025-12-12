/**
 * IP Address Generator
 * Generate random IP addresses
 *
 * Online tool: https://devtools.at/tools/ip-generator
 *
 * @packageDocumentation
 */

function createIdGenerator() {
  let id = 0;
  return () => id++;
}

function generateRandomOctet(): number {
  return Math.floor(Math.random() * 256);
}

function generateIpv4(ipClass: IpClass, excludeReserved: boolean): string {
  let octets: number[];

  switch (ipClass) {
    case "classA":
      // Class A: 1.0.0.0 - 126.255.255.255
      octets = [
        Math.floor(Math.random() * 126) + 1,
        generateRandomOctet(),
        generateRandomOctet(),
        generateRandomOctet()
      ];
      break;
    case "classB":
      // Class B: 128.0.0.0 - 191.255.255.255
      octets = [
        Math.floor(Math.random() * 64) + 128,
        generateRandomOctet(),
        generateRandomOctet(),
        generateRandomOctet()
      ];
      break;
    case "classC":
      // Class C: 192.0.0.0 - 223.255.255.255
      octets = [
        Math.floor(Math.random() * 32) + 192,
        generateRandomOctet(),
        generateRandomOctet(),
        generateRandomOctet()
      ];
      break;
    case "private":
      // Private ranges: 10.x.x.x, 172.16-31.x.x, 192.168.x.x
      const privateRanges = [
        () => [10, generateRandomOctet(), generateRandomOctet(), generateRandomOctet()],
        () => [172, Math.floor(Math.random() * 16) + 16, generateRandomOctet(), generateRandomOctet()],
        () => [192, 168, generateRandomOctet(), generateRandomOctet()]
      ];
      octets = privateRanges[Math.floor(Math.random() * privateRanges.length)]();
      break;
    case "loopback":
      // Loopback: 127.x.x.x
      octets = [127, generateRandomOctet(), generateRandomOctet(), generateRandomOctet()];
      break;
    default: // "any"
      octets = [
        generateRandomOctet(),
        generateRandomOctet(),
        generateRandomOctet(),
        generateRandomOctet()
      ];

      // Exclude reserved ranges if requested
      if (excludeReserved) {
        const firstOctet = octets[0];
        // Exclude: 0.x.x.x, 127.x.x.x, 224-255.x.x.x
        if (firstOctet === 0 || firstOctet === 127 || firstOctet >= 224) {
          return generateIpv4(ipClass, excludeReserved); // Regenerate
        }
      }
  }

  return octets.join(".");
}

function generateRandomHextet(): string {
  return Math.floor(Math.random() * 65536).toString(16);
}

function generateIpv6(): string {
  const hextets = Array.from({ length: 8 }, () => generateRandomHextet());
  return hextets.join(":");
}

// Export for convenience
export default { encode, decode };
