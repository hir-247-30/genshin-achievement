import {importAchievementTemplate} from "@servers/services/importService.js";

async function main (): Promise<void> {
    await importAchievementTemplate();
}

main();