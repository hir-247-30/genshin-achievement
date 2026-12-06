import {importAchievementTemplate} from "@servers/services/importService.js";

async function main (): Promise<void> {
    const achievementTemplate = await importAchievementTemplate();
    console.log(achievementTemplate);
}

main();