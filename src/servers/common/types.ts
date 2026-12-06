export type Achievement = {
    id         : number;
    category_id: number;
    title      : string;
    description: string;
    completed  : boolean;
};

export type AchievementTemplateApiResponse = {
    data: Record<`${number}`, AchievementTemplateCategory>;
};

type AchievementTemplateCategory = {
    id: number;
    name: string;
    achievementList: AchievementTemplate[];
};

type AchievementTemplate = {
    id: number;
    details: AchievementTemplateDetail[];
};

type AchievementTemplateDetail = {
    id: number;
    title: string;
    description: string;
};

export type UIAFAchievementList = {
    lists: UIAFAchievement
};

type UIAFAchievement = {
    id: number;
    status: UIAFAchievementStatus;
    current: number;
    timestamp: number;
};

type UIAFAchievementStatus = 1 | 2 | 3;