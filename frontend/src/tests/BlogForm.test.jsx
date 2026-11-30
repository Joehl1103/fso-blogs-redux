import { test, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'

import BlogForm from '../components/Blogs/BlogForm.jsx'
import blogInfoReducer from '../reducers/blogInfoSlice.js'
import tokenReducer from '../reducers/tokenSlice.js'

vi.mock('../reducers/blogSlice.js', async () => {
    return {
        addBlog: vi.fn(() => ({ type: 'blogs/addBlogMock' }))
    }
})

const user = userEvent.setup()

test('submitting the blog form dispatches addBlog with entered fields', async () => {
    const blogSlice = await import('../reducers/blogSlice.js')
    const store = configureStore({
        reducer: {
            blogInfo: blogInfoReducer,
            token: tokenReducer,
        },
        preloadedState: {
            blogInfo: { title: '', author: '', url: '' },
            token: 'Bearer token',
        }
    })

    render(
        <Provider store={store}>
            <BlogForm setOpen={vi.fn()} setError={vi.fn()} />
        </Provider>
    )

    await user.type(screen.getByTestId('title'), 'Title')
    await user.type(screen.getByTestId('author'), 'Author')
    await user.type(screen.getByTestId('url'), 'url')

    await user.click(screen.getByTestId('createBlogButton'))

    expect(blogSlice.addBlog).toHaveBeenCalledTimes(1)
    expect(blogSlice.addBlog).toHaveBeenCalledWith(
        {
            title: 'Title',
            author: 'Author',
            url: 'url',
            likes: 0,
            user: null,
        },
        'Bearer token'
    )
})
