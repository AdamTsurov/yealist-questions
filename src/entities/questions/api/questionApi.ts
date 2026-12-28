import type {
  IQuestion,
  IQuestionApiResponse,
  IQuestionParams,
  QuestionByIdParams,
} from '@/entities/questions/model/types'
import { baseApi } from '@/shared/api/baseApi'
import { buildQueryParams } from '../lib/buildQueryParams'
import { mockQuestions } from '../model/mockQuestions'

const filterQuestions = (params: IQuestionParams) => {
  const query = params.title?.trim().toLowerCase() ?? ''
  const keywords = params.keywords?.trim().toLowerCase() ?? ''

  return mockQuestions.filter((question) => {
    const text =
      `${question.title} ${question.description} ${question.shortAnswer} ${question.longAnswer} ${question.keywords.join(' ')}`.toLowerCase()
    return (
      (!query || text.includes(query)) &&
      (!keywords || text.includes(keywords)) &&
      (!params.skills?.length ||
        question.questionSkills.some((skill) => params.skills?.includes(skill.id))) &&
      (!params.specializations?.length ||
        question.questionSpecializations.some((specialization) =>
          params.specializations?.includes(specialization.id)
        )) &&
      (!params.complexity?.length || params.complexity.includes(question.complexity)) &&
      (!params.rate?.length || params.rate.includes(question.rate))
    )
  })
}

export const getMockQuestionsResponse = (params: IQuestionParams = {}): IQuestionApiResponse => {
  const filtered = filterQuestions(params)
  const limit = params.limit ?? 8
  const page = params.page ?? 1
  const start = (page - 1) * limit

  return { total: filtered.length, page, limit, data: filtered.slice(start, start + limit) }
}

export const questionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    fetchQuestions: builder.query<IQuestionApiResponse, IQuestionParams>({
      async queryFn(params, _api, _extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: 'questions/public-questions',
            params: buildQueryParams(params),
          })
          if ('data' in result) return { data: result.data as IQuestionApiResponse }
        } catch {
          return { data: getMockQuestionsResponse(params) }
        }
        return { data: getMockQuestionsResponse(params) }
      },
    }),
    fetchQuestionById: builder.query<IQuestion, QuestionByIdParams>({
      async queryFn(id, _api, _extraOptions, baseQuery) {
        try {
          const result = await baseQuery({ url: `questions/public-questions/${id}` })
          if ('data' in result) return { data: result.data as IQuestion }
        } catch {
          const question = mockQuestions.find((item) => item.id === Number(id))
          return question
            ? { data: question }
            : { error: { status: 404, data: 'Question not found' } }
        }
        const question = mockQuestions.find((item) => item.id === Number(id))
        return question
          ? { data: question }
          : { error: { status: 404, data: 'Question not found' } }
      },
    }),
  }),
})

export const { useFetchQuestionsQuery, useFetchQuestionByIdQuery } = questionApi
