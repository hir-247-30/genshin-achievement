import { Achievement } from '@servers/common/types.js';

export class AchievementEntity {
    public readonly achievementEntities: Achievement[];

    constructor (entity: Achievement[]) {
        this.achievementEntities = entity;
    }
}