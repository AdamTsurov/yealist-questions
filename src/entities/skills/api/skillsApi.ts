import { baseApi } from '@/shared/api/baseApi'
import type { SkillParams, SkillsApiResponse } from '../model/types'
import { mockSkills } from '../model/mockSkills'

export const skillApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    fetchSkills: builder.query<SkillsApiResponse, SkillParams>({
      async queryFn(params, _api, _extraOptions, baseQuery) {
        try {
          const result = await baseQuery({ url: 'skills', params })
          if ('data' in result) return { data: result.data as SkillsApiResponse }
        } catch {
          const limit = params.limit ?? mockSkills.length
          const page = params.page ?? 1
          const start = (page - 1) * limit
          return {
            data: {
              data: mockSkills.slice(start, start + limit),
              total: mockSkills.length,
              limit,
              page,
            },
          }
        }
        const limit = params.limit ?? mockSkills.length
        const page = params.page ?? 1
        const start = (page - 1) * limit
        return {
          data: {
            data: mockSkills.slice(start, start + limit),
            total: mockSkills.length,
            limit,
            page,
          },
        }
      },
    }),
  }),
})

export const { useFetchSkillsQuery } = skillApi
