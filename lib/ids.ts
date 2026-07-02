import { nanoid } from "nanoid";

export const createUniqueCode = () => `USR-${nanoid(8)}`;
export const createUserId = () => `user_${nanoid(10)}`;
export const createPresenceId = () => `presence_${nanoid(10)}`;
