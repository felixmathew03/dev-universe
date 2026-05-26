import { useEffect, useState } from "react";
import api from "../services/api";
import posthog from '../posthog';
import { logError } from "../utils/logError";

export default function Habits() {

  const [habits, setHabits] = useState([]);
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("token");


  // FETCH HABITS
  const fetchHabits = async () => {
    try {

      const res = await api.get(
       '/habits',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setHabits(res.data);

    } catch (error) {
      console.log(error);
    }
  };


  // CREATE HABIT
  const createHabit = async () => {
    try {

      await api.post(
        "/habits",
        {
          title,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitle("");

      fetchHabits();

    } catch (error) {
      console.log(error);
    }
  };


  // COMPLETE HABIT
  const completeHabit = async (id,title) => {
    try {

      await api.put(
        `/habits/${id}/complete`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    //   posthog.capture("habit_completed", {
    //     habit: habit.title,
    //   });
    posthog.capture(
      "habit_completed",
      {
        habit: title,
      }
    );
      fetchHabits();

    } catch (error) {
        // Sentry.captureException(error);
        logError(error, {
          section: "habits/complete",
          habit:title
        });
      console.log(error);
    }
  };


  // DELETE HABIT
  const deleteHabit = async (id,title) => {
    try {

      await api.delete(
        `/habits/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchHabits();

    } catch (error) {
      console.log(error);
      logError(error, {
        section: "habits/delete",
        habit:title
      });
    }
  };


  useEffect(() => {
    fetchHabits();
  }, []);


  return (
    <div className="space-y-8">

      <div className="flex gap-4">

        <input
          type="text"
          placeholder="Enter habit..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-[#1f2937] px-4 py-3 rounded-xl w-full outline-none"
        />

        <button
          onClick={createHabit}
          className="bg-indigo-600 px-6 rounded-xl hover:bg-indigo-700"
        >
          Add
        </button>
      </div>


      <div className="grid gap-5">

        {habits.map((habit) => (

          <div
            key={habit._id}
            className="bg-[#111827] border border-gray-800 p-6 rounded-3xl flex justify-between items-center"
          >

            <div>
              <h2 className="text-xl font-semibold">
                {habit.title}
              </h2>

              <p className="text-gray-400 mt-2">
                🔥 Streak: {habit.streakCount}
              </p>
            </div>


            <div className="flex gap-3">

              <button
                onClick={() => completeHabit(habit._id,habit.title)}
                className="bg-green-600 px-5 py-2 rounded-xl"
              >
                Complete
              </button>

              <button
                onClick={() => deleteHabit(habit._id,habit.title)}
                className="bg-red-600 px-5 py-2 rounded-xl"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}