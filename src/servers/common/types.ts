export type AchievementTemplateApiResponse = {
    data: Record<`${number}`, AchievementCategory>;
};

type AchievementCategory = {
    id: number;
    name: string;
    achievementList: Achievement[];
};

type Achievement = {
    id: number;
    details: AchievementDetail[];
};

type AchievementDetail = {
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