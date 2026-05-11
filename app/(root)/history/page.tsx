import { getCurrentUser } from "@/lib/actions/auth.action";
import { getCompletedInterviewsByUserId } from "@/lib/actions/general.action";
import HistoryClient from "@/components/history/HistoryClient";

async function HistoryPage() {
  const user = await getCurrentUser();
  const userInterviews = await getCompletedInterviewsByUserId(user?.id!);

  return <HistoryClient user={user} userInterviews={userInterviews || []} />;
}

export default HistoryPage;
