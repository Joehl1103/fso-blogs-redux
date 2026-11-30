export const mockBlog = {
        id: "blog-1",
        title: "Routing notes",
        author: "Ada",
        url: "https://example.com",
        likes: 0,
        user: {
            _id: "user-id",
    }
        
}

export const blogUser = {
    _id: "user-id",
    username: "Username",
    blogs: [mockBlog]
}
