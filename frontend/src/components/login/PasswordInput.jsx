import { useState } from "react";
import { EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";

export default function PasswordInput({ password, setPassword }) {
  const [visible, setVisible] = useState(false);

  return (
      <div data-testid="password" className="flex flex-row ml-">
        <div>
          <label data-testid="password-label" className='' htmlFor="password">Password:</label>
          <input
              data-testid="password-input"
              type={visible ? "text" : "password"}
              value={password}
              placeholder="password"
              id="password"
              onChange={({ target }) => setPassword(target.value)}
              className="input ml-15px w-143px"
          />
        </div>
        <span className="p-1 m-0" onClick={() => setVisible(!visible)}>
          {visible ? <EyeInvisibleOutlined /> : <EyeOutlined />}
        </span>
      </div>
  );
}
