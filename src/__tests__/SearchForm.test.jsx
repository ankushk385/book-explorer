import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import SearchForm from '../components/SearchForm.jsx'

test('requires at least one field', () => {
  const onSearch = jest.fn()
  render(<SearchForm onSearch={onSearch} />)
  fireEvent.click(screen.getByRole('button', {name:/search/i}))
  expect(screen.getByRole('alert')).toHaveTextContent(/Please enter at least one field/i)
})

test('submits when one field filled', () => {
  const onSearch = jest.fn()
  render(<SearchForm onSearch={onSearch} />)
  fireEvent.change(screen.getByLabelText(/Title/i), {target:{value:'Clean Code'}})
  fireEvent.click(screen.getByRole('button', {name:/search/i}))
  expect(onSearch).toHaveBeenCalled()
})
