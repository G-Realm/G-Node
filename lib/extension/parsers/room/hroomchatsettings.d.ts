import { HPacket } from "../../../protocol/hpacket";

export class HRoomChatSettings {
  constructor(packet: HPacket);

  /**
   * Append the room chat settings to an existing packet
   * @param packet Packet to append to
   */
  appendToPacket(packet: HPacket): void;

  /**
   * What is the flood sensitivity level
   */
  get floodSensitivity(): number;
  set floodSensitivity(val: number);
}