import { render, screen } from '@testing-library/react'
import Home from '../app/page'
import { describe, it, expect } from 'vitest'

describe('Home', () => {
    it('renders the holiday party invitation', () => {
        render(<Home />)

        // Check for main heading
        expect(screen.getByText(/CHRISTMAS PARTY/i)).toBeInTheDocument()

        // Check for RSVP Form iframe
        expect(screen.getByTitle(/RSVP Form/i)).toBeInTheDocument()
    })
})
