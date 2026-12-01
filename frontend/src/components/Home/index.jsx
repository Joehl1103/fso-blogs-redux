import { Avatar, Card, Flex, Heading, Link, Separator, Text } from "@radix-ui/themes";
import styles from "./index.module.css"

function Home(){
    return(
        <Flex direction="column" align="center">
            <Heading as="h1" mb="6">Redux Blog Listing</Heading>
            <Flex direction="column" gap="3" maxWidth="40rem" mx="5"> 
                <Flex direction="column" gap="3" mt="3" align="">
                    <Text as="p">
                        This is a shared list of blogs. Sign in to add a post, open one, and see who else is writing.
                    </Text>
                    <Text as="p">
                        A blog has a title, an author, and a link. Open a post to like it or leave a comment. You can remove a blog you added.
                    </Text>
                    <Text as="p">
                        The Users page lists each account and how many blogs that person has published.
                    </Text>
                </Flex>
            </Flex>
            <Card size="1" mt="9" mx="9" color="accent" className={styles.card}>
                <Text as="h4">Stack</Text><br/>
                <Text size="1">Frontend</Text>
                <ul>
                        <li>JavaScript / React.js</li>
                        <li>axios / React Router</li>
                        <li>Vite / Vitest / React Testing Library</li>
                        <li>components and icons: radix-ui / Font Awesome; font: open-props</li>
                </ul>
                <Separator size="4"/>
                <Text size="1">Backend</Text>
                <ul>
                    <li>Node.js / Express / JWT / Bcrypt</li>
                    <li>MongoDB / Mongoose</li>
                    <li>Supertest</li>
                </ul>
            </Card>
            <Card size="1" mt="2" mx="9" color="accent" className={styles.card}>
                <Flex gap="2" justify="center" align="center">
                    <Text size="1">Contributors</Text>
                    <Link  href="https://grok.com/product/bot" target="_blank" rel="noreferrer" underline="none" title="grokbot">
                        <Avatar className={styles.avatar} size="1" src="/grokbot.svg" fallback="G" alt="Grok Bot" />
                    </Link>
                    <Link href="https://github.com/Joehl1103" target="_blank" rel="noreferrer" underline="none" title="joseph loomis">
                        <Avatar className={styles.avatar} size="1" src="/headshot.svg" fallback="J" alt="Joseph Loomis" />
                    </Link>
                </Flex>
            </Card>
       </Flex>
    )
}


export default Home
