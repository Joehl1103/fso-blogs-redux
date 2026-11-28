import { Callout } from "@radix-ui/themes"
import { ExclamationTriangleIcon } from "@radix-ui/react-icons"

function Notification({errorMessage}){
       return (
            <Callout.Root data-testid="error-notification"  mb="0.25rem" size="1" color="red" role="alert">
                <Callout.Icon>
                    <ExclamationTriangleIcon/>
                </Callout.Icon>
                <Callout.Text>
                    {errorMessage}
                </Callout.Text>
            </Callout.Root>
       ) 
    }
export default Notification
