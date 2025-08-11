// import React from 'react'
// import { AuthorBg } from '../assets/images'
// import { Checked, More, XdCompany } from '../assets/icons'

// const Projects = () => {
//   return (
//     <div>
//       <div className="relative">
//         {/* Background image */}
//         <img
//           src={AuthorBg}
//           alt="very large bg"
//           className="w-full h-auto"
//         />
//         {/* Overlay content */}
//         <div className="absolute top-0 left-0 p-4">
//           <span className="text-white font-bold text-[18px]">Tablets</span>
//           <p className="text-[#A0AEC0] text-[14px] flex gap-2"> <Checked/> 30 done this month</p>
//           <div>
//             <div className='flex justify-between gap-100 mt-4'>
//             <span className='text-[#A0AEC0] text-[10px] '>COMPANIES</span>
//             <span className='text-[#A0AEC0] text-[10px] '>BUDGET</span>
//             <span className='text-[#A0AEC0] text-[10px] '>STATUS</span>
//             <span className='text-[#A0AEC0] text-[10px] '>COMPLETION</span>
//             </div>
//             {/* Below items */}
//             <ul>
//               <li className='border-t-1 border-white'>
//                 <div>
//                   <XdCompany/>
//                   <span>Chakra Soft UI Version</span>
//                   <span className='text-white text-[14px] '>$14,000</span>
//                   <span>Working here you must chose Done , Working or Canceled</span>
//                   <span>how much work is done, here you must choose how much work you did </span>
//                   <img src={More} alt='More img'></img>
//                 </div>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Projects


import React, { useState } from "react";
import { AuthorBg } from "../assets/images";
import { Checked, More, XdCompany, CreateImg } from "../assets/icons";

// A simple modal wrapper for adding new projects
const ModalWrapper = ({ onClose, onAdd }) => {
  const [company, setCompany] = useState("");
  const [budget, setBudget] = useState("");
  const [status, setStatus] = useState("Working");
  const [completion, setCompletion] = useState(0);

  const handleSubmit = () => {
    if (!company || !budget) return;
    onAdd({ company, budget, status, completion });
    onClose();
  };

  return (
    <div className=" fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-96">
        <h2 className="text-lg font-bold mb-4">Add New Project</h2>
        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="border p-2 w-full mb-3"
        />
        <input
          type="number"
          placeholder="Budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="border p-2 w-full mb-3"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border p-2 w-full mb-3"
        >
          <option value="Working">Working</option>
          <option value="Done">Done</option>
          <option value="Canceled">Canceled</option>
        </select>
        <input
          type="number"
          placeholder="Completion %"
          value={completion}
          onChange={(e) => setCompletion(Number(e.target.value))}
          min="0"
          max="100"
          className="border p-2 w-full mb-3"
        />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="bg-gray-400 text-white px-3 py-1 rounded">
            Cancel
          </button>
          <button onClick={handleSubmit} className="bg-blue-500 text-white px-3 py-1 rounded">
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const addProject = (newProject) => {
    setProjects((prev) => [...prev, newProject]);
  };

  return (
    <div>
      <div className="relative">
        <img src={AuthorBg} alt="very large bg" className="w-full h-auto" />

        <div className="absolute top-0 left-0 p-4 w-full">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-white font-bold text-[18px]">Tablets</span>
              <p className="text-[#A0AEC0] text-[14px] flex gap-2">
                <Checked /> {projects.length} done this month
              </p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              title="Add New Project"
              className="group cursor-pointer outline-none hover:rotate-90 duration-300"
            >
              <CreateImg />
            </button>
          </div>

          <div className="mt-4">
            <div className="flex justify-between">
              <span className="text-[#A0AEC0] text-[10px]">COMPANIES</span>
              <span className="text-[#A0AEC0] text-[10px]">BUDGET</span>
              <span className="text-[#A0AEC0] text-[10px]">STATUS</span>
              <span className="text-[#A0AEC0] text-[10px]">COMPLETION</span>
            </div>
            <ul>
              {projects.map((p, index) => (
                <li key={index} className="border-t border-white py-2 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <XdCompany />
                    <span className="text-white">{p.company}</span>
                  </div>
                  <span className="text-white">${p.budget}</span>
                  <span className="text-white">{p.status}</span>
                  <span className="text-white">{p.completion}%</span>
                  <img src={More} alt="More" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {showModal && <ModalWrapper onClose={() => setShowModal(false)} onAdd={addProject} />}
    </div>
  );
};

export default Projects;
