import dayjs from "dayjs";
import { redirect } from "next/navigation";

import { getHomeData, getUserTrainData } from "@/app/_lib/api/fetch-generated";

export const requireOnboarding = async () => {
  const [homeDataResponse, userTrainDataResponse] = await Promise.all([
    getHomeData(dayjs().format("YYYY-MM-DD")),
    getUserTrainData(),
  ]);

  if (homeDataResponse.status !== 200 || userTrainDataResponse.status !== 200) {
    return;
  }

  const hasActiveWorkoutPlan = !!homeDataResponse.data.activeWorkoutPlanId;
  const hasTrainData = !!userTrainDataResponse.data;

  if (!hasActiveWorkoutPlan || !hasTrainData) {
    redirect("/onboarding");
  }
};
