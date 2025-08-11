// import React from "react";
// import { AuthorBg } from "../assets/images";
// import { AdminImg, CreateImg, OnlineImg } from "../assets/icons";

// const Authors = () => {
//   return (
//     <div>
//       <div className="relative">
//         {/* Background image */}
//         <img src={AuthorBg} alt="very large bg" className="w-full h-auto" />
//         {/* Overlay content */}
//         <div className="absolute top-0 left-0 p-3 ">
//           <div className="flex justify-between gap-[900px]   items-center ">
//             <span className="text-white font-bold text-[18px]">Tablets</span>
//             <button
//               title="Add New"
//               className="group cursor-pointer outline-none hover:rotate-90 duration-300"
//             >
//               <CreateImg/>
//             </button>
//           </div>

//           <div className="Below-items">
//             <ul className="flex flex-wrap  gap-6 mt-3">
//               <li className="flex justify-between w-[520px] ">
//                 <div className="flex justify-between items-center gap-5 border-t-1 border-zinc-600">
//                     <img src={AdminImg} alt=""></img>
//                     <div className="flex flex-col gap-1">
//                         <span className="text-[14px] text-whiter ">Esthera Jackson</span>
//                         <p className="text-[14px] text-[#A0AEC0] ">esthera@simmmple.com</p>
//                     </div>
//                     <div>
//                         <span className="text-[14px] text-white ">Manager</span>
//                         <p className="text-[14px] text-[#A0AEC0] ">Organization</p>
//                     </div>
//                     <img src={OnlineImg} alt="this person is now online"></img>
//                     <span className="text-white text-center text-[20px] ">11/08/2025</span>
//                 </div>
//               </li>
//               <li className="flex justify-between">
//                 <div className="flex justify-between items-center gap-5 border-t-1 border-zinc-600">
//                     <img src={AdminImg} alt=""></img>
//                     <div className="flex flex-col gap-1">
//                         <span className="text-[14px] text-whiter ">Esthera Jackson</span>
//                         <p className="text-[14px] text-[#A0AEC0] ">esthera@simmmple.com</p>
//                     </div>
//                     <div>
//                         <span className="text-[14px] text-white ">Manager</span>
//                         <p className="text-[14px] text-[#A0AEC0] ">Organization</p>
//                     </div>
//                     <img src={OnlineImg} alt="this person is now online"></img>
//                     <span className="text-white text-center text-[20px] ">11/08/2025</span>
//                 </div>
//               </li>
//               <li className="flex justify-between">
//                 <div className="flex justify-between items-center gap-5 border-t-1 border-zinc-600">
//                     <img src={AdminImg} alt=""></img>
//                     <div className="flex flex-col gap-1">
//                         <span className="text-[14px] text-whiter ">Esthera Jackson</span>
//                         <p className="text-[14px] text-[#A0AEC0] ">esthera@simmmple.com</p>
//                     </div>
//                     <div>
//                         <span className="text-[14px] text-white ">Manager</span>
//                         <p className="text-[14px] text-[#A0AEC0] ">Organization</p>
//                     </div>
//                     <img src={OnlineImg} alt="this person is now online"></img>
//                     <span className="text-white text-center text-[20px] ">11/08/2025</span>
//                 </div>
//               </li>
              
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Authors;

import React, { useState } from "react";
import { AuthorBg } from "../assets/images";
import { AdminImg, CreateImg, OnlineImg } from "../assets/icons";
import ModalWrapper from "../Components/ModalWrapper";

const initialAuthors = [
  {
    name: "Esthera Jackson",
    email: "esthera@simmmple.com",
    role: "Manager",
    org: "Organization",
    date: "11/08/2025",
    img: AdminImg,
    statusImg: OnlineImg,
  },
];

const Authors = () => {
  const [authors, setAuthors] = useState(initialAuthors);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    org: "",
    date: "",
    imageUrl: "",
  });

  const renderAvatar = (img, alt = "avatar") => {
    if (!img) return null;
    if (typeof img === "string") {
      return (
        <img src={img} alt={alt} className="w-12 h-12 rounded-full object-cover"
        />
      );
    }
    const Icon = img;
    return <Icon />;
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    setForm({ name: "", email: "", role: "", org: "", date: "", imageUrl: "" });
  };

  const handleAddAuthor = (e) => {
    e.preventDefault();
    const newAuthor = {
      name: form.name || "No name",
      email: form.email || "no-email",
      role: form.role || "Member",
      org: form.org || "Organization",
      date:
        form.date ||
        new Date().toLocaleDateString("en-GB"), // dd/mm/yyyy style
      img: form.imageUrl?.trim() || AdminImg,
      statusImg: OnlineImg,
    };

    setAuthors((prev) => [newAuthor, ...prev]);
    closeModal();
  };

  return (
    <div>
      <div className="relative">
        {/* Background image */}
        <img src={AuthorBg} alt="very large bg" className="w-full h-auto" />

        {/* Overlay content */}
        <div className="absolute top-0 left-0 p-3 w-full">
          <div className="flex items-center justify-between">
            <span className="text-white font-bold text-[18px]">Tablets</span>
            <button title="Add New" onClick={openModal} className="group cursor-pointer outline-none hover:rotate-90 duration-300"
            >
              <CreateImg />
            </button>
          </div>

          {/* Authors list */}
          <div className="Below-items">
            <ul className="flex flex-wrap gap-6 mt-3">
              {authors.map((a, idx) => (
                <li key={idx} className="w-[950px] ">
                  <div className="w-full flex items-center  border-t border-zinc-600 p-3">
                    {/* avatar (either image url or icon component) */}
                    {renderAvatar(a.img, a.name)}
                    <div className="flex justify-between w-full">
                      <div className="flex items-center">
                        <div>
                          <span className="text-[14px] text-white font-medium">
                            {a.name}
                          </span>
                          <p className="text-[14px] text-[#A0AEC0]">
                            {a.email}
                          </p>
                        </div>
                        <div className="text-center ml-70 ">
                          <span className="text-[14px]   text-white">
                            {a.role}
                          </span>
                          <p className="text-[14px] text-[#A0AEC0]">{a.org}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-5  ">
                        {/* status icon */}
                        <div className=" ">{renderAvatar(a.statusImg , "status")}</div>
                        {/* date */}
                        <span className="text-white text-[14px] ">
                          {a.date}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Modal for creating an author */}
      {isModalOpen && (
        <ModalWrapper onClose={closeModal}>
          <form onSubmit={handleAddAuthor} className="space-y-3">
            <h3 className="text-lg font-semibold">Add new author</h3>

            <input
              className="w-full border p-2 rounded"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              className="w-full border p-2 rounded"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              className="w-full border p-2 rounded"
              placeholder="Role (e.g. Manager)"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
            <input
              className="w-full border p-2 rounded"
              placeholder="Organization"
              value={form.org}
              onChange={(e) => setForm({ ...form, org: e.target.value })}
            />
            <input
              type="date"
              className="w-full border p-2 rounded"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
            <input
              className="w-full border p-2 rounded"
              placeholder="Image URL (optional)"
              value={form.imageUrl}
              onChange={(e) =>
                setForm({ ...form, imageUrl: e.target.value })
              }
            />

            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={closeModal}
                className="px-4 py-2 rounded border"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-blue-600 text-white"
              >
                Add
              </button>
            </div>
          </form>
        </ModalWrapper>
      )}
    </div>
  );
};

export default Authors;
