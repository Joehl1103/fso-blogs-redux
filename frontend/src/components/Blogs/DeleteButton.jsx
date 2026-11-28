import { Button } from "@radix-ui/themes"

const DeleteButton = ({ blog, handleBlogDelete }) => {
    return (
        <>
            <Button
                onClick={() => handleBlogDelete(blog.id, blog.title, blog.author)}
            >
                delete blog
            </Button>
            <br />
        </>
    );
};

export default DeleteButton;
