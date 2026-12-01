import { Flex, Heading, Text } from "@radix-ui/themes";
import { GrokBotIcon, HeadshotIcon } from "../Util/icons"

function Home(){
    return(
        <Flex direction="column">
            <Flex direction="column" gap="3" maxWidth="40rem" mx="5"> <Heading as="h1" align="center">Home</Heading>
                <Flex direction="column" gap="3" mt="3">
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
        <GrokBotIcon/>
        <HeadshotIcon/>
        </Flex>
    )
}


export default Home
