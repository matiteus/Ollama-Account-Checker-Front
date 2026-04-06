type Account = {
  id: string;
  email: string;
  session_limited: boolean;
  weekly_limited: boolean;
  time_till_unlock_session: string | null;
  time_till_unlock_week: string | null;
};
export default Account;