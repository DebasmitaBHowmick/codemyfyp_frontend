import { useState } from "react";
import BiodataForm from "../components/BiodataForm";
import Preview from "../components/Preview";
import TemplateSelector from "../components/TemplateSelector";
import PhotoUpload from "../components/PhotoUpload";
import { createBiodata,  updateBiodata } from "../services/api";
import useTitle from "../hooks/useTitle";
import { useLocation, useNavigate } from "react-router-dom";
import {toast} from "react-toastify"



const Dashboard = () => {

useTitle("Dashboard");
const location = useLocation();
const navigate = useNavigate();
// store biodata
  const [data, setData] = useState(location.state?.editData || {});

  // store selected template
  const [template, setTemplate] =useState("template1");
  const [showPreview, setShowPreview] = useState(false);

   async function handleSave() {

    try {

      const payload = {...data, template };
      await createBiodata(payload);

       if (data._id) {
      await updateBiodata(data._id, payload);
      toast.success("Biodata updated successfully");
    } else {
      await createBiodata(payload);
      toast.success("Biodata saved successfully");
    }

      setData({})
      setTemplate(false);

      navigate('/profile')

    } catch (error) {
      console.log(error.message);
      toast.error("Error saving biodata");
    }
  };


  return (
    <div className="grid md:grid-cols-2 gap-6 p-6">
      {/* LEFT SIDE FORM */}
      <div className="space-y-6">

        <BiodataForm data={data} setData={setData} setShowPreview={setShowPreview} />

        <PhotoUpload data={data} setData={setData} />

        <TemplateSelector template={template} setTemplate={setTemplate}/>

        <button onClick={handleSave} disabled={!showPreview}
            className="bg-green-500 hover:bg-green-700 text-white px-4 py-2 rounded transition mr-3">
            Save 
        </button>

        <button onClick={() => setShowPreview(true)}
        className="mt-4 bg-red-800 hover:bg-red-900 text-white px-4 py-2 rounded mr-3" >
           Generate Preview
        </button>

       

      </div>

      {/* RIGHT SIDE PREVIEW */}
      <div>

        <h2 className="font-bold mb-3 text-lg">
          Live Preview
        </h2>
        {showPreview && (
          <Preview data={data} template={template} />
        )}
      </div>
    </div>
  )
}

export default Dashboard
