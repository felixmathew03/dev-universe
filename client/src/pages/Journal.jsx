import { useEffect, useState } from "react";
import posthog from '../posthog';
import api from "../services/api";
import { logError } from "../utils/logError";

import ReactMarkdown from "react-markdown";

export default function Journal() {

  const [journals, setJournals] = useState([]);

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    tags: "",
  });

  const token = localStorage.getItem("token");


  // FETCH JOURNALS
  const fetchJournals = async () => {
    try {

      const res = await api.get(
        "/journals",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setJournals(res.data);

    } catch (error) {
      console.log(error);
      logError(error, {
        section: "journals/fetch"
      });
      
    }
  };


  // CREATE JOURNAL
  const createJournal = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        "/journals",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setFormData({
        title: "",
        content: "",
        tags: "",
      });

      fetchJournals();

    } catch (error) {
      console.log(error);
      logError(error, {
        section: "journals/add",
        journal:formData.title
      });
    }
  };


  // DELETE JOURNAL
  const deleteJournal = async (id,title) => {
    try {

      await api.delete(
        `/journals/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchJournals();

    } catch (error) {
      console.log(error);
      logError(error, {
        section: "journal/delete",
        journal:title
      });
    }
  };


  useEffect(() => {
    fetchJournals();
  }, []);


  // SEARCH FILTER
  const filteredJournals = journals.filter(
    (journal) =>
      journal.title
        .toLowerCase()
        .includes(search.toLowerCase())
  );


  return (
    <div className="space-y-10">

      {/* FORM */}
      <form
        onSubmit={createJournal}
        className="bg-[#111827] p-6 rounded-3xl border border-gray-800 space-y-5"
      >

        <h2 className="text-2xl font-bold">
          Create Journal
        </h2>


        <input
          type="text"
          placeholder="Journal title"
          value={formData.title}
          onChange={(e) =>
            setFormData({
              ...formData,
              title: e.target.value,
            })
          }
          className="w-full bg-[#1f2937] px-4 py-3 rounded-xl outline-none"
        />


        <textarea
          placeholder="Write markdown content..."
          value={formData.content}
          onChange={(e) =>
            setFormData({
              ...formData,
              content: e.target.value,
            })
          }
          className="w-full bg-[#1f2937] px-4 py-3 rounded-xl outline-none h-52"
        />


        <input
          type="text"
          placeholder="Tags (comma separated)"
          value={formData.tags}
          onChange={(e) =>
            setFormData({
              ...formData,
              tags: e.target.value,
            })
          }
          className="w-full bg-[#1f2937] px-4 py-3 rounded-xl outline-none"
        />


        <button
          type="submit"
          className="bg-indigo-600 px-6 py-3 rounded-xl hover:bg-indigo-700"
        >
          Save Journal
        </button>

      </form>


      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search journals..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="w-full bg-[#111827] border border-gray-800 px-4 py-4 rounded-2xl outline-none"
      />


      {/* JOURNAL CARDS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

        {filteredJournals.map((journal) => (

          <div
            key={journal._id}
            className="bg-[#111827] border border-gray-800 rounded-3xl p-6"
          >

            <div className="flex justify-between items-start">

              <div>
                <h2 className="text-2xl font-bold">
                  {journal.title}
                </h2>

                <p className="text-gray-500 text-sm mt-2">
                  {new Date(
                    journal.createdAt
                  ).toLocaleDateString()}
                </p>
              </div>


              <button
                onClick={() =>
                  deleteJournal(journal._id.journal.title)
                }
                className="bg-red-600 px-4 py-2 rounded-xl"
              >
                Delete
              </button>

            </div>


            {/* TAGS */}
            <div className="flex flex-wrap gap-2 mt-5">

              {journal.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-indigo-600/20 text-indigo-400 px-3 py-1 rounded-full text-sm"
                >
                  #{tag}
                </span>
              ))}

            </div>


            {/* MARKDOWN CONTENT */}
            <div className="prose prose-invert max-w-none mt-6">

              <ReactMarkdown>
                {journal.content}
              </ReactMarkdown>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}