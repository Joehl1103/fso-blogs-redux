import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Box, Table } from "@radix-ui/themes"
import { LinkWithIcon } from '../Util/icons'
import styles from "./index.module.css"

const UserView = () => {
    const users = useSelector(state => state.users)
    return (
        <Box align="center" className={styles.main}>
            <Table.Root>
                <Table.Header>
                    <Table.Row>
                        <Table.ColumnHeaderCell>Username</Table.ColumnHeaderCell>
                        <Table.ColumnHeaderCell justify="end">Number of Blogs</Table.ColumnHeaderCell>
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {users.map(u => {
                        return(
                            <Table.Row key={u._id}>
                                <Table.Cell><Link to={`/users/${u._id}`}><LinkWithIcon>{u.username}</LinkWithIcon></Link></Table.Cell>
                                <Table.Cell justify="end">{u.blogs.length}</Table.Cell>
                            </Table.Row>
                        )
                    })}
                </Table.Body>
            </Table.Root>
        </Box>
    )
}

export default UserView
