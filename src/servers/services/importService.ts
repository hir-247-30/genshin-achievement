import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { GENSHIN_ACHIEVEMENT_TEMPLATE_API_URL } from '@servers/common/const.js';
import { AchievementTemplateApiResponse } from '@servers/common/types.js';

export async function importAchievementTemplate (): Promise<void | AchievementTemplateApiResponse> {
    const requestOptions = {
        url   : GENSHIN_ACHIEVEMENT_TEMPLATE_API_URL,
        method: 'GET',
    };

    return await axiosRequest<AchievementTemplateApiResponse>(requestOptions);
}

async function axiosRequest<T> (requestOptions: AxiosRequestConfig): Promise<void | T> {
    return axios(requestOptions)
        .then((res: AxiosResponse<T>) => {
            return res.data;
        })
        .catch((e: AxiosError<{ error: string; }>) => {
                console.log(e.message);
            }
        );
}