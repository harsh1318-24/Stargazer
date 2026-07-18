import { useEffect, useState } from "react";
import { Plus, Trash2, BookOpen } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
export default function Journal() {
    useGSAP(() => {
  gsap.from("#journal-title", {
    y: -40,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
  });
});
  const [pages, setPages] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("journalPages"));

    if (saved && saved.length > 0) {
      setPages(saved);
      setSelected(saved[0].id);
    } else {
      const firstPage = {
        id: Date.now(),
        title: "My First Entry",
        content: "",
        date: new Date().toLocaleString(),
      };

      setPages([firstPage]);
      setSelected(firstPage.id);
    }
  }, []);

  useEffect(() => {
    if (pages.length > 0) {
      localStorage.setItem("journalPages", JSON.stringify(pages));
    }
  }, [pages]);

  const addPage = () => {
    const page = {
      id: Date.now(),
      title: `Entry ${pages.length + 1}`,
      content: "",
      date: new Date().toLocaleString(),
    };

    setPages((prev) => [...prev, page]);
    setSelected(page.id);
  };

  const deletePage = (id) => {
    if (pages.length === 1) return;

    const updated = pages.filter((p) => p.id !== id);
    setPages(updated);
    setSelected(updated[0].id);
  };

  const updatePage = (field, value) => {
    setPages((prev) =>
      prev.map((page) =>
        page.id === selected ? { ...page, [field]: value } : page
      )
    );
  };

  const current = pages.find((p) => p.id === selected);

  return (<section id="journal">
<div className="flex min-h-screen flex-col items-center justify-center bg-[#5C705C] p-12">
    <h1
  id="journal-title"
  className="stargazer-font mb-10 text-6xl text-[#F7F4EC]"
>
  Moonlit Pages
</h1>
      <div className="flex h-[720px] overflow-hidden rounded-[30px] shadow-2xl">

        {/* Sidebar */}
        <div className="flex w-64 flex-col bg-[#70856E]">

          {/* Header */}
          <div className="relative flex h-16 items-center justify-center border-b border-black/10">

            <h1 className="flex items-center gap-2 text-base font-semibold text-black">
              <BookOpen size={16} />
              Journal
            </h1>

            <button
              onClick={addPage}
              className="absolute right-4 rounded-full bg-white p-2 text-[#5C705C] shadow transition hover:scale-110"
            >
              <Plus size={16} />
            </button>
          </div>

          {/* Entries */}
          <div className="flex-1 overflow-y-auto">

            {pages.map((page) => (
              <div
                key={page.id}
                onClick={() => setSelected(page.id)}
                className={`cursor-pointer border-b border-black/10 p-4 transition ${
                  selected === page.id
                    ? "bg-[#859983]"
                    : "hover:bg-[#859983]"
                }`}
              >
                <div className="flex items-center justify-between">

                  <div>
                    <h2 className="font-medium text-black">
                      {page.title}
                    </h2>

                    <p className="text-xs text-black/60">
                      {page.date}
                    </p>
                  </div>

                  <Trash2
                    size={17}
                    onClick={(e) => {
                      e.stopPropagation();
                      deletePage(page.id);
                    }}
                    className="cursor-pointer text-black transition hover:text-red-500"
                  />

                </div>
              </div>
            ))}

          </div>

        </div>
                {/* Notebook */}
        <div className="w-[900px] bg-[#FDFBF7] p-10">

          {current && (
            <div className="flex h-full flex-col">

              <input
                value={current.title}
                onChange={(e) =>
                  updatePage("title", e.target.value)
                }
                className="mb-2 w-full border-none bg-transparent text-4xl font-serif outline-none text-black"
              />

              <p className="mb-8 text-gray-500">
                {current.date}
              </p>

              <textarea
                value={current.content}
                onChange={(e) =>
                  updatePage("content", e.target.value)
                }
                placeholder={`How are you feeling today?

Write whatever is on your mind...`}
                className="flex-1 resize-none border-none bg-transparent text-lg leading-9 outline-none text-black"
              />

              <div className="mt-5 text-right text-green-600">
                ✓ Saved Automatically
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
    </section>
  );
}