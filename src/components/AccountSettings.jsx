import { useNavigate } from "react-router-dom";
import ChangeAccountData from "./ChangeAccountData";
import ChangeAccountPassword from "./ChangeAccountPassword";
import Loading from "./Loading";
import { useUser } from "../context/userContext";

function AccountSettings() {
  const { user, isPending } = useUser();
  const navigate = useNavigate();

  if (isPending) return <Loading />;

  if (!user._id) navigate("/login", { replace: true });

  return (
    <div className="user-view__content">
      <ChangeAccountData user={user} />
      <div className="line">&nbsp;</div>
      <ChangeAccountPassword />
    </div>
  );
}

export default AccountSettings;
