import { Flex, Link, Text } from "@radix-ui/themes"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { DotFilledIcon } from "@radix-ui/react-icons"
import { faGithub } from "@fortawesome/free-brands-svg-icons"
import styles from "./Footer.module.css"

const Footer = () => {
    return (
        <Flex direction="column" align="center" justify="center" gap="1">
            <Text size="1">Created by Joseph Loomis</Text>
            <Flex className={styles.createdBy} align="center" gap="2" pb="0" mb="0">
                <Link className={styles.bottomText} href="https://joseph-loomis.com" aria-label="personal website"><Text size="1">joseph-loomis.com</Text></Link>
                <DotFilledIcon/>
                <Link
                    href="https://github.com/Joehl1103/fso-blogs-redux"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub repository"
                    className={styles.bottomText}
                >
                    <FontAwesomeIcon icon={faGithub} />
                </Link>
            </Flex>
        </Flex>
    )
}

export default Footer
