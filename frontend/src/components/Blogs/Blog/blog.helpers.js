import commentsService from '../../../services/commentsService'

const getAllCommentsAndFilterById = async (blogId) =>{
    const allComments = await commentsService.getAllComments()
    if (!Array.isArray(allComments) || allComments.length === 0) {
        return []
    }
    return allComments.filter(c => c?.blog?.id === blogId)
}

const formatDate = (date) =>{
    const dateInLocale = date.toLocaleString()
    const split = dateInLocale.split(',')
    return `${split[0]} at ${split[1]}`
}

export { getAllCommentsAndFilterById, formatDate }
