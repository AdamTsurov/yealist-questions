import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import QuestionItem from './QuestionItem'

describe('QuestionItem', () => {
  it('shows the short answer and detail link after opening the card', () => {
    render(
      <MemoryRouter>
        <ul>
          <QuestionItem
            id={7}
            title="Что такое React?"
            shortAnswer="React строит интерфейсы."
            rate={4}
            complexity={3}
            itemImage="/question.png"
          />
        </ul>
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', { name: 'Что такое React?' }))

    expect(screen.getByText('React строит интерфейсы.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Подробнее/ })).toHaveAttribute('href', '/question/7')
  })
})
