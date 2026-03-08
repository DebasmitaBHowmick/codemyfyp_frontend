function TemplateOne({ data }) {

  return (

    <div className="bg-white p-6 rounded-lg shadow space-y-3">

      <h1 className="text-center text-xl font-bold text-red-600">
        Marriage Biodata
      </h1>

      {/* Photo */}
      {data.photo && (
        <img
          src={data.photo}
          className="w-32 h-32 rounded mx-auto object-cover"
        />
      )}

      <div className="grid md:grid-cols-2 gap-2 mt-4">

        <p><b>Name:</b> {data.name}</p>
        <p><b>Gender:</b> {data.gender}</p>
        <p><b>Age:</b> {data.age}</p>
        <p><b>Height:</b> {data.height}</p>

        <p><b>Religion:</b> {data.religion}</p>
        <p><b>Caste:</b> {data.caste}</p>

        <p><b>Mother Tongue:</b> {data.motherTongue}</p>
        <p><b>Nationality:</b> {data.nationality}</p>

        <p><b>Phone:</b> {data.phone}</p>
        <p><b>Email:</b> {data.email}</p>

        <p className="md:col-span-2">
          <b>Address:</b> {data.address}
        </p>

      </div>

      <hr/>

      <h3 className="font-semibold text-red-500">
        Education & Profession
      </h3>

      <p><b>Education:</b> {data.education}</p>
      <p><b>Profession:</b> {data.profession}</p>
      <p><b>Organisation:</b> {data.organisation}</p>
      <p><b>Income:</b> {data.income}</p>

      <hr/>

      <h3 className="font-semibold text-yellow-500">
        Family Details
      </h3>

      <p><b>Father:</b> {data.fatherName}</p>
      <p><b>Father Occupation:</b> {data.fatherOccupation}</p>

      <p><b>Mother:</b> {data.motherName}</p>
      <p><b>Mother Occupation:</b> {data.motherOccupation}</p>

      <p><b>Siblings:</b> {data.siblings}</p>
      <p><b>Family Type:</b> {data.familyType}</p>
      <p><b>Family Status:</b> {data.familyStatus}</p>
      <p><b>Native Place:</b> {data.nativePlace}</p>

      <hr/>

      <h3 className="font-semibold text-red-500">
        Horoscope
      </h3>

      <p><b>Rashi:</b> {data.rashi}</p>
      <p><b>Nakshatra:</b> {data.nakshatra}</p>
      <p><b>Gothra:</b> {data.gothra}</p>

      <p><b>Birth Time:</b> {data.birthTime}</p>
      <p><b>Birth Place:</b> {data.birthPlace}</p>

    </div>

  );

}

export default TemplateOne;