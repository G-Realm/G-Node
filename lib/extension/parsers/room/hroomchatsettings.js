import util from "util";
import { HPacket } from "../../../protocol/hpacket.js";

export class HRoomChatSettings {
    #floodSensitivity;

    [util.inspect.custom](depth) {
        const indent = "  ".repeat(depth > 2 ? depth - 2 : 0);
        return    `${indent}HRoomChatSettings {\n`
            + `${indent}  floodSensitivity: ${util.inspect(this.#floodSensitivity, {colors: true})}\n`
            + `${indent}}`
    }

    constructor(packet) {
        if(!(packet instanceof HPacket)) {
            throw new Error("HRoomChatSettings.constructor: packet must be an instance of HPacket");
        }

        [ this.#floodSensitivity ] = packet.read('i');
    }

    appendToPacket(packet) {
        if(!(packet instanceof HPacket)) {
            throw new Error("HRoomModSettings.appendToPacket: packet must be an instance of HPacket")
        }

        packet.append('i', this.#floodSensitivity);
    }

    get floodSensitivity() {
        return this.#floodSensitivity;
    }

    set floodSensitivity(val) {
        if(!Number.isInteger(val)) {
            throw new Error("HRoomChatSettings.floodSensitivity: must be an integer")
        }

        this.#floodSensitivity = val;
    }
}