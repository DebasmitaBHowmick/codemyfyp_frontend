/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import useTitle from "../hooks/useTitle";


function BiodataForm({ data, setData, }) {

useTitle("Biodata");

  // age calculation from DOB
  function calculateAge(dob) {

    if (!dob) return "";

    const birth = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birth.getFullYear();

    const m = today.getMonth() - birth.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }

    return age;
  }


  function handleChange(e) {

    const { name, value } = e.target;

    if (name === "dob") {

      const age = calculateAge(value);

      setData({...data,
        dob: value,
        age: age
      });

    } else {

      setData({ ...data, [name]: value  });

    }

  }
  const inputStyle = "border rounded-md p-2 focus:ring-2 focus:ring-red-300 transition";

//calculation for completion of biodata
const filledFields = Object.values(data).filter(Boolean).length;
const totalFields = 29; // number of fields in your schema
const completion = Math.round((filledFields / totalFields) * 100);

  return (

    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6">

        {/* Progress bar */}
    <div>
      <p className="text-sm mb-1">Profile Completion</p>

      <div className="w-full bg-gray-200 h-2 rounded">
        <div
          className="bg-red-500 h-2 rounded"
          style={{ width: `${completion}%` }}
        ></div>
      </div>

      <p className="text-xs mt-1 text-gray-500">{completion}% completed</p>
    </div>

      {/* PERSONAL DETAILS */}
     
      <div className="bg-white shadow-md rounded-lg p-5 border-l-4 border-red-400 space-y-6">

        <h2 className="text-lg font-bold text-red-500 mb-4">
          Personal Details
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            name="name"
            placeholder="Full Name"
            className={inputStyle}
            value={data.name || ""}
            onChange={handleChange}
          />

          <select
            name="gender"
            className={inputStyle}
            value={data.gender || ""}
            onChange={handleChange}
          >
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>

          <input
            type="date"
            name="dob"
            className={inputStyle}
            value={data.dob || ""}
            onChange={handleChange}
          />

          <input
            value={data.age || ""}
            placeholder="Age"
            readOnly
            className="border rounded-md p-2 bg-gray-100"
          />

          <input
            name="height"
            placeholder="Height"
            className={inputStyle}
            value={data.height || ""}
            onChange={handleChange}
          />

          <input
            name="religion"
            placeholder="Religion"
            className={inputStyle}
            value={data.religion || ""}
            onChange={handleChange}
          />

          <input
            name="caste"
            placeholder="Caste"
            className={inputStyle}
            value={data.caste || ""}
            onChange={handleChange}
          />

          <input
            name="motherTongue"
            placeholder="Mother Tongue"
            className={inputStyle}
            value={data.motherTongue || ""}
            onChange={handleChange}
          />

          <input
            name="maritalStatus"
            placeholder="Marital Status"
            className={inputStyle}
            value={data.maritalStatus || ""}
            onChange={handleChange}
          />

          <input
            name="nationality"
            placeholder="Nationality"
            className={inputStyle}
            value={data.nationality || ""}
            onChange={handleChange}
          />

        </div>

      </div>


      {/* CONTACT DETAILS */}
      <div className="bg-white shadow-md rounded-lg p-5 border-l-4 border-yellow-400">

        <h2 className="text-lg font-bold text-yellow-500 mb-4">
          Contact Details
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            name="phone"
            placeholder="Phone"
            className={inputStyle}
            value={data.phone || ""}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email"
            className={inputStyle}
            value={data.email || ""}
            onChange={handleChange} />

          <input
            name="address"
            placeholder="Address"
            className="border rounded-md p-2 md:col-span-2"
            value={data.address || ""}
            onChange={handleChange} />

        </div>

      </div>


      {/* EDUCATION & PROFESSION */}
      <div className="bg-white shadow-md rounded-lg p-5 border-l-4 border-red-400">

        <h2 className="text-lg font-bold text-red-500 mb-4">
          Education & Profession
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            name="education"
            placeholder="Education"
            className={inputStyle}
            value={data.education || ""}
            onChange={handleChange}
          />

          <input
            name="profession"
            placeholder="Profession"
            className={inputStyle}
            value={data.profession || ""}
            onChange={handleChange}
          />

          <input
            name="organisation"
            placeholder="Organisation"
            className={inputStyle}
            value={data.organisation || ""}
            onChange={handleChange}
          />

          <input
            name="income"
            placeholder="Income"
            className={inputStyle}
            value={data.income || ""}
            onChange={handleChange}
          />

        </div>

      </div>


      {/* FAMILY DETAILS */}
      <div className="bg-white shadow-md rounded-lg p-5 border-l-4 border-yellow-400">

        <h2 className="text-lg font-bold text-yellow-500 mb-4">
          Family Details
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            name="fatherName"
            placeholder="Father Name"
            className={inputStyle}
            value={data.fatherName || ""}
            onChange={handleChange}
          />

          <input
            name="fatherOccupation"
            placeholder="Father Occupation"
            className={inputStyle}
            value={data.fatherOccupation || ""}
            onChange={handleChange}
          />

          <input
            name="motherName"
            placeholder="Mother Name"
            className={inputStyle}
            value={data.motherName || ""}
            onChange={handleChange}
          />

          <input
            name="motherOccupation"
            placeholder="Mother Occupation"
            className={inputStyle}
            value={data.motherOccupation || ""}
            onChange={handleChange}
          />

          <input
            name="siblings"
            placeholder="Siblings"
            className={inputStyle}
            value={data.siblings || ""}
            onChange={handleChange}
          />

          <input
            name="familyType"
            placeholder="Family Type"
            className={inputStyle}
            value={data.familyType || ""}
            onChange={handleChange} />

          <input
            name="familyStatus"
            placeholder="Family Status"
            className={inputStyle}
            value={data.familyStatus || ""}
            onChange={handleChange}
          />

          <input
            name="nativePlace"
            placeholder="Native Place"
            className={inputStyle}
            value={data.nativePlace || ""}
            onChange={handleChange}
          />

        </div>

      </div>


      {/* HOROSCOPE */}
      <div className="bg-white shadow-md rounded-lg p-5 border-l-4 border-red-400">

        <h2 className="text-lg font-bold text-red-500 mb-4">
          Horoscope 
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            name="rashi"
            placeholder="Rashi"
            className={inputStyle}
            value={data.rashi || ""}
            onChange={handleChange}
          />

          <input
            name="nakshatra"
            placeholder="Nakshatra"
            className={inputStyle}
            value={data.nakshatra || ""}
            onChange={handleChange}/>

          <input
            name="gothra"
            placeholder="Gothra"
            className={inputStyle}
            value={data.gothra || ""}
            onChange={handleChange}
          />

          <input
            name="birthTime"
            placeholder="Birth Time"
            className={inputStyle}
            value={data.birthTime || ""}
            onChange={handleChange}
          />

          <input
            name="birthPlace"
            placeholder="Birth Place"
            className={inputStyle}
            value={data.birthPlace || ""}
            onChange={handleChange}
          />

        </div>
        </div>
     
      
    </motion.div>

  );

}

export default BiodataForm;
