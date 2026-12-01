import { mkdirSync, writeFileSync } from "node:fs";

// 3026 年博物馆里的一块说明牌，冷面口吻解释 2026 年的家用物品。
// 牌子本身就是展品说明（meta）：这台冰球大小的音箱一生都在等唤醒词；
// 反转在结尾——被拔掉电源那天，它终于回答了主人从没问过的问题。

const subject = "This placard explains the 2026 Echo Dot,";
const device = "a hockey-puck-sized speaker that spent its life listening for the word Alexa";
const twist = "and, on the day it was unplugged, answered the one question its owners never asked:";
const verdict = "what it thought of them.";

const placard = `${subject} ${device} ${twist} ${verdict}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", placard);
