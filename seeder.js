import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
//load samples data
import { users } from "./_data/UserRoles/users.js";
import { AllTeam } from "./_data/MyTeam/All-Team.js";
import { Coaches } from "./_data/MyTeam/Coaches.js";
import { Parents } from "./_data/MyTeam/Parents.js";
import { Athletes } from "./_data/MyTeam/Athletes.js";
//load models
import User from "./models/User.js";
import Team from "./models/Team.js";
import Coache from "./models/Coaches.js";
import Parent from "./models/Parents.js";
import Athlete from "./models/Athletes.js";
//team-stats sample data
import { TeamTotal } from "./_data/MyTeamStatsTables/Team-Total.js";
import { PassingData } from "./_data/MyTeamStatsTables/Passing-Data.js";
import { PassingOpponentData } from "./_data/MyTeamStatsTables/Passing-Opponent-Data.js";
import { RushingData } from "./_data/MyTeamStatsTables/Rushing-Data.js";
import { RushingOpponentData } from "./_data/MyTeamStatsTables/Rushing-Opponent-Data.js";
import { ReceivingData } from "./_data/MyTeamStatsTables/Receiving-Data.js";
import { ReceivingOpponentData } from "./_data/MyTeamStatsTables/Receiving-Opponent-Data.js";
import { BlockingData } from "./_data/MyTeamStatsTables/Blocking-Data.js";
import { BlockingOpponentData } from "./_data/MyTeamStatsTables/Blocking-Opponent-Data.js";
import { DefenceData } from "./_data/MyTeamStatsTables/Defense-Data.js";
import { DefenceOpponentData } from "./_data/MyTeamStatsTables/Defense-Opponent-Data.js";
import { KickingData } from "./_data/MyTeamStatsTables/Kicking-Data.js";
import { KickingOpponentData } from "./_data/MyTeamStatsTables/Kicking-Opponent-Data.js";
import { KickOffData } from "./_data/MyTeamStatsTables/KickOff-Data.js";
import { KickOffOpponentData } from "./_data/MyTeamStatsTables/KickOff-Opponent-Data.js";
// load models
import TeamTotalStats from "./models/TeamStats/TeamTotalStats.js";
import PassingStats from "./models/TeamStats/PassingStats.js";
import RushingStats from "./models/TeamStats/RushingStats.js";
import ReceivingStats from "./models/TeamStats/ReceivingStats.js";
import BlockingStats from "./models/TeamStats/BlockingStats.js";
import DefenseStats from "./models/TeamStats/DefenseStats.js";
import KickingStats from "./models/TeamStats/KickingStats.js";
import KickOffStats from "./models/TeamStats/KickOffStats.js";
import Season from "./models/Seasons.js";
import Game from "./models/games.js";
import Clip from "./models/Clips.js";
import Video from "./models/video.js";

dotenv.config();

connectDB();

const importData = async () => {
  try {
    const sampleusers = users.map((user) => {
      return { ...user };
    });

    const sampleTeams = AllTeam.map((team) => {
      return { ...team };
    });
    const sampleCoaches = Coaches.map((coach) => {
      return { ...coach };
    });
    const sampleAthletes = Athletes.map((athlete) => {
      return { ...athlete };
    });
    const sampleParents = Parents.map((parent) => {
      return { ...parent };
    });

    //team-stats imported sample data
    const sampleTeamTotal = TeamTotal.map((teamTotal) => {
      return { ...teamTotal };
    });
    const samplePassing = PassingData.map((passing) => {
      return { ...passing };
    });
    const samplePassingOpponent = PassingOpponentData.map((passingOD) => {
      return { ...passingOD };
    });
    const sampleRushing = RushingData.map((rushing) => {
      return { ...rushing };
    });
    const sampleRushingOpponent = RushingOpponentData.map((rushingOD) => {
      return { ...rushingOD };
    });
    const sampleReceiving = ReceivingData.map((receivings) => {
      return { ...receivings };
    });
    const sampleReceivingOpponent = ReceivingOpponentData.map((receivingOD) => {
      return { ...receivingOD };
    });
    const sampleBlocking = BlockingData.map((blocking) => {
      return { ...blocking };
    });
    const sampleBlockingOpponent = BlockingOpponentData.map((blockingOD) => {
      return { ...blockingOD };
    });
    const sampleDefense = DefenceData.map((defenses) => {
      return { ...defenses };
    });
    const sampleDefenseOpponent = DefenceOpponentData.map((defensesOD) => {
      return { ...defensesOD };
    });
    const sampleKicking = KickingData.map((kicking) => {
      return { ...kicking };
    });
    const sampleKickingOpponent = KickingOpponentData.map((kickingOD) => {
      return { ...kickingOD };
    });
    const sampleKickOff = KickOffData.map((kickOff) => {
      return { ...kickOff };
    });
    const sampleKictOffOpponent = KickOffOpponentData.map((kickOffOD) => {
      return { ...kickOffOD };
    });

    await User.create(sampleusers);
    await Team.create(sampleTeams);
    await Coache.create(sampleCoaches);
    await Athlete.create(sampleAthletes);
    await Parent.create(sampleParents);

    await TeamTotalStats.create(sampleTeamTotal);
    await PassingStats.create(samplePassing);
    await PassingStats.create(samplePassingOpponent);
    await RushingStats.create(sampleRushing);
    await RushingStats.create(sampleRushingOpponent);
    await ReceivingStats.create(sampleReceiving);
    await ReceivingStats.create(sampleReceivingOpponent);
    await BlockingStats.create(sampleBlocking);
    await BlockingStats.create(sampleBlockingOpponent);
    await DefenseStats.create(sampleDefense);
    await DefenseStats.create(sampleDefenseOpponent);
    await KickingStats.create(sampleKicking);
    await KickingStats.create(sampleKickingOpponent);
    await KickOffStats.create(sampleKickOff);
    await KickOffStats.create(sampleKictOffOpponent);

    console.log("Data imported!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    await Team.deleteMany();
    await Coache.deleteMany();
    await Athlete.deleteMany();
    await Parent.deleteMany();

    await TeamTotalStats.deleteMany();
    await PassingStats.deleteMany();
    await RushingStats.deleteMany();
    await ReceivingStats.deleteMany();
    await BlockingStats.deleteMany();
    await DefenseStats.deleteMany();
    await KickingStats.deleteMany();
    await KickOffStats.deleteMany();

    await Season.deleteMany();
    await Video.deleteMany();
    await Clip.deleteMany();
    await Game.deleteMany();

    console.log("Data destroy!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") destroyData();
else importData();
