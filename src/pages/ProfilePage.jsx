/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { updateBiodata, deleteBiodata } from "../services/api";
import useTitle from "../hooks/useTitle";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import fetchData from "../services/fetchData";
import { toast } from "react-toastify";


const ProfilePage = ({template}) => {
useTitle('My Profile');

const [data, setData] = useState({});
const navigate = useNavigate();

useEffect(()=> {
  fetchData(setData)
}, []);

async function handleUpdate() {
  if (!data?._id) {
    toast.warn("No biodata found");
    return;
  }

  try {
    const payload = {...data, template };
    await updateBiodata(data._id, payload);
    toast.success("Biodata updated successfully");

    navigate("/dashboard", {
      state: {editData: data}
    });

    fetchData();
  } 
  catch (error) {
    console.log(error);
    toast.error("Update failed");
  }
};

//deleting the data
async function handleDelete() {
  if (!data?._id) {
    toast.warn("No biodata found to delete");
    return;
  }
  try {
    await deleteBiodata(data._id);
   
    toast.success("Deleted Successfully");
    navigate('/dashboard');

     setData({});

  } catch (error) {
    console.log(error);
    toast.error("There's some error in the deleting field")
  }
};




  return (
     <motion.div  initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
     className="p-6 max-w-4xl mx-auto space-y-6">

      <h1 className="text-2xl font-bold text-red-500">
        Profile Information
      </h1>

      {/* PHOTO */}
      {data.photo && (
        <div className="flex justify-center">
          <img
            src={data.photo}
            alt={ data.name || "profile"}
            className="w-36 h-36 rounded object-cover shadow"
          />
        </div>
      )}

      {/* PERSONAL DETAILS */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="font-semibold text-red-500 mb-3">
          Personal Details
        </h2>

        <div className="grid md:grid-cols-2 gap-2">

          <p><b>Name:</b> {data.name}</p>
          <p><b>Gender:</b> {data.gender}</p>

          <p><b>DOB:</b> {data.dob}</p>
          <p><b>Age:</b> {data.age}</p>

          <p><b>Height:</b> {data.height}</p>
          <p><b>Religion:</b> {data.religion}</p>

          <p><b>Caste:</b> {data.caste}</p>
          <p><b>Mother Tongue:</b> {data.motherTongue}</p>

          <p><b>Marital Status:</b> {data.maritalStatus}</p>
          <p><b>Nationality:</b> {data.nationality}</p>

        </div>
      </div>


      {/* CONTACT DETAILS */}
      <div className="bg-white shadow rounded p-4">

        <h2 className="font-semibold text-yellow-500 mb-3">
          Contact Details
        </h2>

        <div className="grid md:grid-cols-2 gap-2">

          <p><b>Phone:</b> {data.phone}</p>
          <p><b>Email:</b> {data.email}</p>

          <p className="md:col-span-2">
            <b>Address:</b> {data.address}
          </p>

        </div>

      </div>


      {/* EDUCATION & PROFESSION */}
      <div className="bg-white shadow rounded p-4">

        <h2 className="font-semibold text-red-500 mb-3">
          Education & Profession
        </h2>

        <div className="grid md:grid-cols-2 gap-2">

          <p><b>Education:</b> {data.education}</p>
          <p><b>Profession:</b> {data.profession}</p>

          <p><b>Organisation:</b> {data.organisation}</p>
          <p><b>Income:</b> {data.income}</p>

        </div>

      </div>


      {/* FAMILY DETAILS */}
      <div className="bg-white shadow rounded p-4">

        <h2 className="font-semibold text-yellow-500 mb-3">
          Family Details
        </h2>

        <div className="grid md:grid-cols-2 gap-2">

          <p><b>Father Name:</b> {data.fatherName}</p>
          <p><b>Father Occupation:</b> {data.fatherOccupation}</p>

          <p><b>Mother Name:</b> {data.motherName}</p>
          <p><b>Mother Occupation:</b> {data.motherOccupation}</p>

          <p><b>Siblings:</b> {data.siblings}</p>
          <p><b>Family Type:</b> {data.familyType}</p>

          <p><b>Family Status:</b> {data.familyStatus}</p>
          <p><b>Native Place:</b> {data.nativePlace}</p>

        </div>

      </div>


      {/* HOROSCOPE */}
      <div className="bg-white shadow rounded p-4">

        <h2 className="font-semibold text-red-500 mb-3">
          Horoscope
        </h2>

        <div className="grid md:grid-cols-2 gap-2">

          <p><b>Rashi:</b> {data.rashi}</p>
          <p><b>Nakshatra:</b> {data.nakshatra}</p>

          <p><b>Gothra:</b> {data.gothra}</p>
          <p><b>Birth Time:</b> {data.birthTime}</p>

          <p><b>Birth Place:</b> {data.birthPlace}</p>

        </div>
      </div>

       <button onClick={handleUpdate} 
           className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded transition mr-3">
              Update Biodata
        </button>

        <button onClick={handleDelete} 
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition">
            Delete Biodata
        </button>
    </motion.div>
  )
}

export default ProfilePage

