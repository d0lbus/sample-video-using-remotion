import {Html5Audio, Series, staticFile} from "remotion";
import {BackgroundMusic} from "../components/BackgroundMusic";
import {ColdOpenGoalsScene, ScatteredProblemScene, TooManyAppsScene} from "../scenes/ProblemScenes";
import {ProductRevealScene} from "../scenes/ProductRevealScene";
import {BudgetGoalScene, GoalCreationScene, RoutineConsistencyScene} from "../scenes/Batch2Scenes";
import {
  DashboardReviewScene,
  FocusStackDecisionScene,
  MoreThanOrganizeScene,
  ResumeMemoryScene
} from "../scenes/Batch3Scenes";
import {sceneFrames} from "../styles/trackerTreeTheme";

export function TrackerTreeLaunchPart1() {
  return (
    <>
      <BackgroundMusic />

      <Html5Audio
        src={staticFile("voiceover/tracker-tree-voiceover.wav")}
        volume={1}
      />

      <Series>
        <Series.Sequence durationInFrames={sceneFrames.coldOpenGoals}>
          <ColdOpenGoalsScene />
        </Series.Sequence>

        <Series.Sequence durationInFrames={sceneFrames.scatteredProblem}>
          <ScatteredProblemScene />
        </Series.Sequence>

        <Series.Sequence durationInFrames={sceneFrames.tooManyApps}>
          <TooManyAppsScene />
        </Series.Sequence>

        <Series.Sequence durationInFrames={sceneFrames.productReveal}>
          <ProductRevealScene />
        </Series.Sequence>

        <Series.Sequence durationInFrames={sceneFrames.goalCreation}>
          <GoalCreationScene />
        </Series.Sequence>

        <Series.Sequence durationInFrames={sceneFrames.routineConsistency}>
          <RoutineConsistencyScene />
        </Series.Sequence>

        <Series.Sequence durationInFrames={sceneFrames.budgetGoals}>
          <BudgetGoalScene />
        </Series.Sequence>

        <Series.Sequence durationInFrames={sceneFrames.dashboardReview}>
          <DashboardReviewScene />
        </Series.Sequence>

        <Series.Sequence durationInFrames={sceneFrames.moreThanOrganize}>
          <MoreThanOrganizeScene />
        </Series.Sequence>

        <Series.Sequence durationInFrames={sceneFrames.resumeMemory}>
          <ResumeMemoryScene />
        </Series.Sequence>

        <Series.Sequence durationInFrames={sceneFrames.focusStackDecision}>
          <FocusStackDecisionScene />
        </Series.Sequence>
      </Series>
    </>
  );
}