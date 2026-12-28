import { afterEach, describe, expect, it, vi } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import { baseApi } from '@/shared/api/baseApi'
import { getMockQuestionsResponse, questionApi } from './questionApi'
import { mockQuestions } from '../model/mockQuestions'
import questionsFiltersReducer, {
  setPage,
  setTitle,
} from '@/feature/questionFilters/model/questionsFiltersSlice'
import { skillApi } from '@/entities/skills/api/skillsApi'

const makeStore = () =>
  configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
  })

afterEach(() => vi.unstubAllGlobals())

describe('question API fallback', () => {
  it('returns local questions when the network request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Network unavailable')))
    const store = makeStore()
    const result = await store
      .dispatch(questionApi.endpoints.fetchQuestions.initiate({ limit: 5 }))
      .unwrap()

    expect(result.data).toHaveLength(5)
    expect(result.total).toBe(mockQuestions.length)

    const question = await store
      .dispatch(questionApi.endpoints.fetchQuestionById.initiate('1'))
      .unwrap()

    expect(question.id).toBe(1)

    const skills = await store
      .dispatch(skillApi.endpoints.fetchSkills.initiate({ limit: 5 }))
      .unwrap()

    expect(skills.data).toHaveLength(5)
  })

  it('filters mock questions and paginates the result', () => {
    const response = getMockQuestionsResponse({ title: 'react', page: 2, limit: 2 })

    expect(response.total).toBeGreaterThan(2)
    expect(response.page).toBe(2)
    expect(response.data).toHaveLength(2)
    expect(
      response.data.every((question) =>
        `${question.title} ${question.description} ${question.shortAnswer} ${question.longAnswer} ${question.keywords.join(' ')}`
          .toLowerCase()
          .includes('react')
      )
    ).toBe(true)
  })

  it('starts from the first page when a filter changes', () => {
    const secondPage = questionsFiltersReducer(undefined, setPage(2))
    const filtered = questionsFiltersReducer(secondPage, setTitle('React'))

    expect(filtered.page).toBe(1)
  })
})
