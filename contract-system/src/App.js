import "./App.css";
import { useState } from "react";

function App() {
  // 1. 定义表单输入状态：存储姓名和公司
  const [loginForm, setLoginForm] = useState({
    name: "",
    company: "",
  });

  // 2. 定义登录状态：存储当前登录的用户信息（null表示未登录）
  const [currentUser, setCurrentUser] = useState(null);

  // 3. 定义错误提示状态：存储校验失败的提示信息
  const [errorMsg, setErrorMsg] = useState("");

  // 预设员工资料库（可自行添加更多测试数据）
  const validUsers = [
    { id: 1, name: "张三", company: "A公司" },
    { id: 2, name: "李四", company: "B公司" },
    { id: 3, name: "王五", company: "C公司" },
  ];

  // 登录校验逻辑
  const handleLogin = () => {
    // 1. 空值校验：姓名或公司不能为空
    if (!loginForm.name.trim() || !loginForm.company.trim()) {
      setErrorMsg("❌ 姓名和公司不能为空，请填写完整信息！");
      return;
    }

    // 2. 用户匹配：在资料库中查找是否存在该员工
    const foundUser = validUsers.find(
      (user) =>
        user.name === loginForm.name && user.company === loginForm.company,
    );

    if (foundUser) {
      // 3. 匹配成功：更新登录状态，清除错误提示
      setCurrentUser(foundUser);
      setErrorMsg("");
    } else {
      // 4. 匹配失败：更新错误提示
      setErrorMsg("❌ 未查询到该员工信息，请核对姓名和公司！");
    }
  };

  return (
    <div>
      {/* 未登录：显示登录表单 */}
      {!currentUser ? (
        <div className="login-container">
          <h2 className="login-title">商业合同系统 - 员工登录</h2>

          <div>
            <div className="form-group">
              <label className="form-label">员工姓名</label>
              <input
                type="text"
                className="form-input"
                placeholder="请输入您的姓名"
                value={loginForm.name}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, name: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label className="form-label">所属公司</label>
              <input
                type="text"
                className="form-input"
                placeholder="请输入您的公司名称"
                value={loginForm.company}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, company: e.target.value })
                }
              />
            </div>

            {/* 绑定登录函数 */}
            <button className="login-btn" onClick={handleLogin}>
              登录系统
            </button>

            {/* 显示错误提示 */}
            {errorMsg && <p className="error-tip">{errorMsg}</p>}
          </div>
        </div>
      ) : (
        // 已登录：显示欢迎界面
        <div className="welcome-card">
          <h3 className="welcome-title">登录成功！</h3>
          <p className="welcome-info">欢迎您：{currentUser.name}</p>
          <p className="welcome-info">所属公司：{currentUser.company}</p>
          <p
            className="welcome-info"
            style={{ marginTop: "20px", color: "#3182ce" }}
          >
            即将进入合同管理系统...
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
