import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Box, Table } from "@radix-ui/themes"

const UserView = () => {
    const users = useSelector(state => state.users)
    console.log('users',users)
    return (
        <Box>
            <Table.Root>
                <Table.Header>
                    <Table.Row>
                        <Table.ColumnHeaderCell>Username</Table.ColumnHeaderCell>
                        <Table.ColumnHeaderCell>Number of Blogs</Table.ColumnHeaderCell>
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {users.map(u => {
                        return(
                            <Table.Row key={u._id}>
                                <Table.Cell><Link to={`/users/${u._id}`}>{u.username}</Link></Table.Cell>
                                <Table.Cell>{u.blogs.length}</Table.Cell>
                            </Table.Row>
                        )
                    })}
                </Table.Body>
            </Table.Root>
        </Box>
    )
}

export default UserView
