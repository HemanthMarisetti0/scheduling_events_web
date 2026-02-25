import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

function LoginSuccess() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const token = params.get("token");

    if (token) {
      login(token);
      navigate("/calendar");
    } else {
      navigate("/");
    }
  }, [login, navigate, params]);

  return <div>Logging you in...</div>;
}

export default LoginSuccess;
