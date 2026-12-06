import {AchievementTemplateApiResponse, UIAFAchievementList} from '@servers/common/types.js';
import {AchievementEntity} from "@servers/domains/achievementEntity.js";

export class achievementInputAdapter {
    achievementTemplateApiResponse: AchievementTemplateApiResponse;
    uiafAchievementList           : UIAFAchievementList;

    constructor (
        achievementTemplateApiResponse: AchievementTemplateApiResponse,
        uiafAchievementList: UIAFAchievementList
    ) {
        this.achievementTemplateApiResponse = achievementTemplateApiResponse;
        this.uiafAchievementList            = uiafAchievementList;
    }

    public toAchievementEntity (): AchievementEntity {
        // TODO JSON decode して 変換
        return new AchievementEntity(
            [{
                id         : 0,
                category_id: 0,
                title      : '',
                description: '',
                completed  : true
            }]
        );
    }
}

