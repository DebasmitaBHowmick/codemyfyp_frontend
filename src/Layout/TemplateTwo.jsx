function TemplateTwo({ data }) {

  return (

    <div className="bg-yellow-50 p-6 rounded-lg shadow">

      <div className="flex gap-6 items-center">

        {data.photo && (
          <img
            src={data.photo}
            className="w-28 h-28 rounded object-cover"
          />
        )}

        <div>

          <h1 className="text-xl font-bold text-red-600">
            {data.name}
          </h1>

          <p>{data.profession}</p>
          <p>{data.education}</p>

        </div>

      </div>


      <div className="grid md:grid-cols-2 gap-3 mt-6">

        <p><b>Age:</b> {data.age}</p>
        <p><b>Height:</b> {data.height}</p>

        <p><b>Religion:</b> {data.religion}</p>
        <p><b>Caste:</b> {data.caste}</p>

        <p><b>Phone:</b> {data.phone}</p>
        <p><b>Email:</b> {data.email}</p>

        <p><b>Organisation:</b> {data.organisation}</p>
        <p><b>Income:</b> {data.income}</p>

        <p><b>Father:</b> {data.fatherName}</p>
        <p><b>Mother:</b> {data.motherName}</p>

        <p><b>Rashi:</b> {data.rashi}</p>
        <p><b>Nakshatra:</b> {data.nakshatra}</p>

      </div>

    </div>

  );

}

export default TemplateTwo;