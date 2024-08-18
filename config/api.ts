import { Role } from "@prisma/client";

export const PROCESS_FILES_AT_A_TIME = 10;
export const UPDATE_INTERVAL = 5000;
export const TASK_FETCH_INTERVAL = 2000;
export const MAX_FILE_SIZE = 1024 * 1024 * 10;
export const MAX_FILES = 10;

export const CREDITS_PER_FILE_WITH_OUR_API = 5;
export const CREDITS_PER_FILE_WITH_USER_API = 1;

export const CREDIT_VALUE = 0.001;
export const DISCOUNT_RATE = 0.01;
export const MAX_DISCOUNT = 0.3;

export const ADMIN_ROLES: Role[] = ["ADMIN", "SUPERADMIN"];
