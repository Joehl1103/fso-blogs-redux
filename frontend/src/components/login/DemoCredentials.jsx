import { useState } from "react"
import Togglable from "../Togglable"
import { Switch } from "@headlessui/react"

const DemoCredentials = () => {
    const [enabled,setEnabled] = useState(false)
 return (
    <div data-testid="demo-credentials" className="demo-credentials">
        <div className="flex flex-row items-center gap-2 justify-center">
            <p className="text-xs text-gray-600 m-0">Demo credentials:</p>
           <Switch
            data-testid="dc-dev-toggle"
              checked={enabled}
              onChange={setEnabled}
              className="group inline-flex h-3 w-5 items-center rounded-full bg-gray-200 transition data-checked:bg-blue-600"
    >
      <span className="size-2 translate-x-1 rounded-full bg-white transition group-data-checked:translate-x-6" />
    </Switch>
        </div>
        <p className="text-xs"><span className="font-semibold">Username:</span> genericuser</p>
        <p className="text-xs"><span className="font-semibold">Password:</span> Generic1!</p>
    </div>
 )
}

export default DemoCredentials
