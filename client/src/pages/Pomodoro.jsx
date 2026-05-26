import { useEffect, useState } from "react";
import posthog from '../posthog';
import api from "../services/api";
import { logError } from "../utils/logError";

export default function Pomodoro() {

  const WORK_DURATION = 25 * 60;

  const [seconds, setSeconds] =
    useState(WORK_DURATION);

  const [isRunning, setIsRunning] =
    useState(false);

  const [sessions, setSessions] =
    useState([]);

  const token = localStorage.getItem("token");


  // TIMER
  useEffect(() => {

    let interval = null;

    if (isRunning && seconds > 0) {

      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    }


    // SESSION COMPLETE
    if (seconds === 0) {

      setIsRunning(false);

      saveSession();
    }

    return () => clearInterval(interval);

  }, [isRunning, seconds]);


  // SAVE SESSION
  const saveSession = async () => {
    try {

      await api.post(
        "/pomodoro",
        {
          duration: 25,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      posthog.capture(
        "pomodoro_completed",
        {
          duration: 25,
        }
      );
      fetchSessions();

    } catch (error) {
      console.log(error);
      logError(error, {
        section: "pomodoro/save"
      });
    }
  };


  // FETCH SESSIONS
  const fetchSessions = async () => {
    try {

      const res = await api.get(
        "/pomodoro",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSessions(res.data);

    } catch (error) {
      console.log(error);
      logError(error, {
        section: "pomodoro/fetch"
      });
    }
  };


  useEffect(() => {
    fetchSessions();
  }, []);


  // FORMAT TIME
  const minutes = Math.floor(seconds / 60);

  const remainingSeconds = seconds % 60;


  // BUTTONS
  const startTimer = () => {
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(WORK_DURATION);
  };


  return (
    <div className="space-y-10">

      {/* TIMER CARD */}
      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-10 flex flex-col items-center">

        <h2 className="text-3xl font-bold mb-8">
          Pomodoro Focus Timer
        </h2>


        {/* TIMER */}
        <div className="w-72 h-72 rounded-full border-[12px] border-indigo-600 flex items-center justify-center mb-10">

          <h1 className="text-6xl font-bold">
            {String(minutes).padStart(2, "0")}
            :
            {String(
              remainingSeconds
            ).padStart(2, "0")}
          </h1>

        </div>


        {/* CONTROLS */}
        <div className="flex gap-5">

          <button
            onClick={startTimer}
            className="bg-green-600 px-6 py-3 rounded-2xl"
          >
            Start
          </button>

          <button
            onClick={pauseTimer}
            className="bg-yellow-600 px-6 py-3 rounded-2xl"
          >
            Pause
          </button>

          <button
            onClick={resetTimer}
            className="bg-red-600 px-6 py-3 rounded-2xl"
          >
            Reset
          </button>

        </div>

      </div>


      {/* SESSION HISTORY */}
      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          Focus Sessions
        </h2>


        <div className="space-y-4">

          {sessions.map((session) => (

            <div
              key={session._id}
              className="bg-[#1f2937] p-4 rounded-2xl flex justify-between"
            >

              <span>
                {session.duration} Minute Session
              </span>

              <span className="text-gray-400">
                {new Date(
                  session.completedAt
                ).toLocaleString()}
              </span>

            </div>
          ))}

        </div>

      </div>


      {/* ANALYTICS */}
      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          Productivity Analytics
        </h2>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-[#1f2937] p-6 rounded-2xl">
            <p className="text-gray-400">
              Total Sessions
            </p>

            <h2 className="text-4xl font-bold mt-3">
              {sessions.length}
            </h2>
          </div>


          <div className="bg-[#1f2937] p-6 rounded-2xl">
            <p className="text-gray-400">
              Total Focus Time
            </p>

            <h2 className="text-4xl font-bold mt-3">
              {sessions.length * 25}m
            </h2>
          </div>


          <div className="bg-[#1f2937] p-6 rounded-2xl">
            <p className="text-gray-400">
              Productivity Score
            </p>

            <h2 className="text-4xl font-bold mt-3">
              {Math.min(
                sessions.length * 10,
                100
              )}%
            </h2>
          </div>

        </div>

      </div>
    </div>
  );
}